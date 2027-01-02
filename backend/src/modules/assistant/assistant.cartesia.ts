import { logger } from "../../lib/logger";
import { prisma } from "../../lib/prisma";
import type { AssistantLanguage } from "./assistant.schema";

const MONTH_LIMIT = 10_000;
/** So one person cannot use up the whole month in an afternoon. */
const DAY_LIMIT = 2_000;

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
  const month = new Intl.DateTimeFormat("en-US", {
    year: "numeric", month: "2-digit", timeZone: "Asia/Kolkata",
  }).format(now);
  const day = "day:" + new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(now);
  return await take(day, DAY_LIMIT, count) && await take(month, MONTH_LIMIT, count);
}
async function take(period: string, limit: number, count: number): Promise<boolean> {
  const result = await prisma.$runCommandRaw({
    update: "RoyalCartesiaUsage",
    updates: [{
      q: { _id: period, used: { $lte: limit - count } },
      u: { $inc: { used: count } },
      upsert: true,
    }],
    writeConcern: { w: "majority" },
  });
  // The unique month ID prevents a second upsert when the allowance is full.
  return result.ok === 1 && result.n === 1 && !result.writeErrors && !result.writeConcernError;
}

// Royal's dedicated key is server-only. Never fall back to another provider.
const NAARI = "07bc462a-c644-49f1-baf7-82d5599131be";
async function generateSpeech(text: string, language: AssistantLanguage | "auto") {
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
        voice: NAARI,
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

// Cache only fixed, public prompts. Never persist a customer's words or prices.
const prompts = [
  "నేను నారి. మీకు ఏం సహాయం కావాలి?", "I'm Naari. How can I help?",
  "Add to cart?", "కార్ట్‌లో వేయనా?", "Which one?", "ఏది కావాలి?",
  "Added to cart.", "కార్ట్‌లో వేశాను.", "Nothing added.", "ఏదీ జోడించలేదు.",
  "Seat covers or headlights?", "సీట్ కవర్లా, హెడ్ లైట్లా?", "Which car?", "మీ కారు ఏది?",
  "వివరాలు స్క్రీన్‌పై చూడండి.", "Details are on screen.",
];
export const WELCOME_TEXT = prompts[0]!;
type Clip = Awaited<ReturnType<typeof generateSpeech>>;
const clips = new Map<string, Promise<Clip>>();
async function publicClip(id: string, text: string, language: AssistantLanguage | "auto"): Promise<Clip> {
  try {
    const row = await prisma.$runCommandRaw({
      find: "RoyalPublicVoice", filter: { _id: id }, limit: 1, singleBatch: true,
    }) as {cursor?: {firstBatch?: {wav?: string}[]}};
    const wav = row.cursor?.firstBatch?.[0]?.wav;
    if (wav) return {audio: Buffer.from(wav, "base64"), mimeType: "audio/wav"};
  } catch { /* still use the monthly reservation guard */ }
  const clip = await generateSpeech(text,language);
  if (clip) {
    try {
      await prisma.$runCommandRaw({update:"RoyalPublicVoice", updates:[{
        q:{_id:id}, u:{$set:{wav:clip.audio.toString("base64")}}, upsert:true,
      }]});
    } catch { /* keep the process cache if storage is unavailable */ }
  }
  return clip;
}
export async function synthesizeCartesiaSpeech(text: string, language: AssistantLanguage | "auto"): Promise<Clip> {
  if (!prompts.includes(text)) return generateSpeech(text,language);
  // Keep the original key prefix so recordings already paid for are reused.
  const id = "sindhu-v1:" + language + ":" + text;
  const existing = clips.get(id);
  if (existing) return existing;
  const pending = publicClip(id,text,language);
  clips.set(id,pending);
  try {
    const result = await pending;
    if (!result) clips.delete(id);
    return result;
  } catch {
    clips.delete(id);
    return null;
  }
}
