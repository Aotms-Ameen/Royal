import { logger } from "../../lib/logger";
import { prisma } from "../../lib/prisma";
import type { AssistantLanguage } from "./assistant.schema";

const MONTH_LIMIT = 10_000;

function cleanTextForTts(text: string, language: AssistantLanguage | "auto"): string {
  const telugu = language === "te" || (language === "auto" && /[\u0C00-\u0C7F]/.test(text));
  return text
    .replace(/\bRaceX\b/gi, telugu ? "రేస్ ఎక్స్" : "Race X")
    .replace(/\b(LED|USB|GPS|HD|DSP|RMS|AC)\b/gi, word => word.toUpperCase().split("").join(" "))
    .replace(/₹\s*(\d+(?:,\d+)*(?:\.\d+)?)/g, (_, amount) =>
      " " + amount.replace(/,/g, "") + (telugu ? " రూపాయలు" : " rupees"))
    .replace(/₹\s*/g, telugu ? " రూపాయలు " : " rupees ")
    .replace(/[•·—–]/g, ", ")
    .replace(/["*_#`>]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Count Unicode code points, including spaces. Keep failed requests charged
// against this app's budget because the provider may have processed them.
async function reserve(count: number, now = new Date()): Promise<boolean> {
  const period = new Intl.DateTimeFormat("en-US", {
    year: "numeric", month: "2-digit", timeZone: "Asia/Kolkata",
  }).format(now);
  const result = await prisma.$runCommandRaw({
    update: "RoyalCartesiaUsage",
    updates: [{
      q: { _id: period, used: { $lte: MONTH_LIMIT - count } },
      u: { $inc: { used: count } },
      upsert: true,
    }],
    writeConcern: { w: "majority" },
  });
  // The unique month ID prevents a second upsert when the allowance is full.
  return result.ok === 1 && result.n === 1 && !result.writeErrors && !result.writeConcernError;
}

// Royal's dedicated key is server-only. Never fall back to another provider.
const SINDHU = "07bc462a-c644-49f1-baf7-82d5599131be";
export async function synthesizeCartesiaSpeech(text: string, language: AssistantLanguage | "auto") {
  const key = process.env.ROYAL_CARTESIA_API_KEY?.trim();
  if (!key) return null;
  const spoken = cleanTextForTts(text, language).replace(/[<>]/g, " ").trim();
  if (!spoken) return null;
  const telugu = language === "te" || (language === "auto" && /[\u0C00-\u0C7F]/.test(text));
  try {
    if (!await reserve(Array.from(spoken).length)) return null;
    const response = await fetch("https://api.cartesia.ai/tts/bytes", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Cartesia-Version": "2026-08-14",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model_id: "sonic-3.6",
        transcript: spoken,
        voice: SINDHU,
        language: telugu ? "te" : "en",
        output_format: { container: "wav", encoding: "pcm_s16le", sample_rate: 44100 },
        generation_config: { speed: 0.96, volume: 1 },
      }),
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) {
      logger.warn("Royal speech unavailable", { status: response.status });
      return null;
    }
    const audio = Buffer.from(await response.arrayBuffer());
    if (audio.length <= 44 || audio.toString("ascii", 0, 4) !== "RIFF" ||
        audio.toString("ascii", 8, 12) !== "WAVE") return null;
    return { audio, mimeType: "audio/wav" };
  } catch (error) {
    logger.warn("Royal speech request failed", { type: error instanceof Error ? error.name : "unknown" });
    return null;
  }
}
