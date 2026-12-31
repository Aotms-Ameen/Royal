import { GoogleAuth } from "google-auth-library";
import { logger } from "../../lib/logger";
import { prisma } from "../../lib/prisma";
import type { AssistantLanguage } from "./assistant.schema";

const auth = new GoogleAuth({ scopes: ["https://www.googleapis.com/auth/cloud-platform"] });
const MONTH_LIMIT = 900_000;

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
    year: "numeric", month: "2-digit", timeZone: "America/Los_Angeles",
  }).format(now);
  const result = await prisma.$runCommandRaw({
    update: "RoyalChirpUsage",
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

export async function synthesizeChirpSpeech(text: string, language: AssistantLanguage | "auto") {
  const spoken = cleanTextForTts(text, language);
  if (!spoken || !process.env.GOOGLE_APPLICATION_CREDENTIALS) return null;
  const telugu = language === "te" || (language === "auto" && /[\u0C00-\u0C7F]/.test(text));
  const languageCode = telugu ? "te-IN" : "en-IN";
  try {
    const token = await auth.getAccessToken();
    if (!token || !await reserve(Array.from(spoken).length)) return null;
    const response = await fetch("https://texttospeech.googleapis.com/v1/text:synthesize", {
      method: "POST",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify({
        input: { text: spoken },
        voice: { languageCode, name: languageCode + "-Chirp3-HD-Despina" },
        audioConfig: { audioEncoding: "MP3" },
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) {
      logger.warn("Chirp synthesis unavailable", { status: response.status });
      return null;
    }
    const body = await response.json() as { audioContent?: string };
    if (!body.audioContent) return null;
    return { audio: Buffer.from(body.audioContent, "base64"), mimeType: "audio/mpeg" };
  } catch (error) {
    logger.warn("Chirp request failed", { type: error instanceof Error ? error.name : "unknown" });
    return null;
  }
}
