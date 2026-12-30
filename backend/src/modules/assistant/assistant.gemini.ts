import { env } from "../../config/env";
import { logger } from "../../lib/logger";
import { STORE_INFO, STORE_SERVICES } from "./assistant.knowledge";
import type { AssistantLanguage } from "./assistant.schema";
import type { AssistantSession } from "./assistant.session";
import {
  formatRupees,
  getAvailability,
  type AssistantProduct,
} from "./assistant.tools";

const CHAT_TIMEOUT_MS = 20_000;
const MAX_CATALOGUE_ITEMS = 80;
const MAX_HISTORY_TURNS = 6;

export type GeminiChatResult = {
  reply: string;
  language: AssistantLanguage;
  products: AssistantProduct[];
};

export function geminiEnabled(): boolean {
  return Boolean(env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim().length > 0);
}

function buildSystemInstruction(
  language: AssistantLanguage,
  catalogue: AssistantProduct[],
  lowStockThreshold: number,
): string {
  const langRule =
    language === "te"
      ? "Respond in natural, polite Telugu (తెలుగు script). Keep product names and ₹ prices clear."
      : "Respond in crisp, friendly, helpful English. Keep replies concise (1–3 short sentences suitable for voice playback).";

  const productLines = catalogue.slice(0, MAX_CATALOGUE_ITEMS).map((p) => {
    const avail = getAvailability(p, lowStockThreshold);
    const cat = p.category ? ` [${p.category}]` : "";
    const fit = p.fittingCharge > 0 ? ` + fitting ${formatRupees(p.fittingCharge)}` : "";
    return `- ${p.name}${cat}: ${formatRupees(p.price)}${fit} (${avail.label})`;
  });

  return [
    "You are JARVIS, the voice assistant for ROYAL ACCESSORIES (RaceX Car Accessories) in Vijayawada.",
    langRule,
    "Speak like a helpful local showroom advisor, one short thought at a time. For a casual greeting alone, greet back briefly without reciting the company name, location or services. Example in Telugu: హలో అండి! చెప్పండి, ఏం కావాలి? Answer specific questions directly.",
    "In Telugu use everyday Andhra phrasing. Avoid repeating brand names in parentheses.",
    "Only cite prices, stock, and store details from the data below. Never invent prices or products.",
    "",
    `Store: ${STORE_INFO.brand}`,
    `Address: ${STORE_INFO.address}`,
    `Phone / WhatsApp: ${STORE_INFO.phone}`,
    `Hours: ${STORE_INFO.hours}`,
    `Services: ${STORE_SERVICES.join(", ")}`,
    "",
    "Catalogue (sample of live products):",
    ...productLines,
  ].join("\n");
}

function findMatchingProducts(text: string, catalogue: AssistantProduct[]): AssistantProduct[] {
  const q = text.toLowerCase();
  const tokens = q.split(/\s+/).filter((t) => t.length >= 3);
  if (tokens.length === 0) return [];
  return catalogue
    .filter((p) => {
      const hay = `${p.name} ${p.category ?? ""} ${p.summary ?? ""}`.toLowerCase();
      return tokens.some((t) => hay.includes(t));
    })
    .slice(0, 6);
}

export async function runGeminiChat(params: {
  text: string;
  language: AssistantLanguage;
  session: AssistantSession;
  catalogue: AssistantProduct[];
  lowStockThreshold: number;
}): Promise<GeminiChatResult | null> {
  if (!geminiEnabled()) return null;

  const model = (env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY.trim())}`;

  const history = params.session.history.slice(-MAX_HISTORY_TURNS).map((turn) => ({
    role: turn.role === "assistant" ? "model" : "user",
    parts: [{ text: turn.content }],
  }));

  const body = {
    systemInstruction: {
      parts: [{ text: buildSystemInstruction(params.language, params.catalogue, params.lowStockThreshold) }],
    },
    contents: [
      ...history,
      { role: "user", parts: [{ text: params.text }] },
    ],
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 320,
    },
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CHAT_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      logger.warn("gemini chat failed", { status: res.status, model, detail: errText.slice(0, 200) });
      return null;
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const reply = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? "")
      .join("")
      .trim();

    if (!reply) return null;

    return {
      reply,
      language: params.language,
      products: findMatchingProducts(params.text, params.catalogue),
    };
  } catch (err) {
    logger.warn("gemini chat error", {
      message: err instanceof Error ? err.message : String(err),
    });
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export type GeminiVoiceResult = {
  transcript: string;
  reply: string;
  language: AssistantLanguage;
  products: AssistantProduct[];
};

/**
 * Native multimodal voice turn: sends recorded browser audio straight to Gemini
 * so English & Telugu speech works reliably without flaky browser SpeechRecognition.
 */
export async function runGeminiVoiceChat(params: {
  audioBase64: string;
  mimeType: string;
  language: AssistantLanguage | "auto";
  session: AssistantSession;
  catalogue: AssistantProduct[];
  lowStockThreshold: number;
}): Promise<GeminiVoiceResult | null> {
  if (!geminiEnabled()) return null;

  const model = (env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY.trim())}`;

  const cleanMime = (params.mimeType.split(";")[0] ?? "").trim() || "audio/webm";
  const effectiveLang: AssistantLanguage = params.language === "te" ? "te" : "en";

  const langHint =
    params.language === "te"
      ? "The user is speaking Telugu. Transcribe in Telugu script and reply in polite Telugu script."
      : params.language === "en"
        ? "The user is speaking English. Transcribe and reply in English."
        : "Detect whether the user is speaking English or Telugu. Transcribe and reply in that same language.";

  const systemText = [
    buildSystemInstruction(effectiveLang, params.catalogue, params.lowStockThreshold),
    "",
    "IMPORTANT: You are receiving a raw audio recording of the customer's voice.",
    langHint,
    "Respond ONLY with valid JSON (no markdown fences) matching this exact shape:",
    '{"transcript":"exact words the customer spoke","reply":"your concise spoken-style reply","language":"en"}',
    'Set "language" to "te" if the user spoke Telugu, otherwise "en".',
    'If the audio contains only silence, static, background noise, or no clear human speech, return EXACTLY {"transcript":"","reply":"","language":"en"}. NEVER invent or guess a question from the catalogue.',
  ].join("\n");

  const history = params.session.history.slice(-MAX_HISTORY_TURNS).map((turn) => ({
    role: turn.role === "assistant" ? "model" : "user",
    parts: [{ text: turn.content }],
  }));

  const body = {
    systemInstruction: { parts: [{ text: systemText }] },
    contents: [
      ...history,
      {
        role: "user",
        parts: [
          { inlineData: { mimeType: cleanMime, data: params.audioBase64 } },
          { text: "Listen to this customer voice message, transcribe it, and answer as JARVIS in the requested JSON format." },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 380,
      responseMimeType: "application/json",
    },
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 25_000);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      logger.warn("gemini voice failed", { status: res.status, model, detail: errText.slice(0, 220) });
      return null;
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };

    const raw = data.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? "")
      .join("")
      .trim();

    if (!raw) return null;

    const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    const parsed = JSON.parse(cleaned) as {
      transcript?: string;
      reply?: string;
      language?: string;
    };

    const transcript = String(parsed.transcript ?? "").trim();
    const reply = String(parsed.reply ?? "").trim();
    const language: AssistantLanguage = parsed.language === "te" ? "te" : "en";

    return {
      transcript,
      reply,
      language,
      products: transcript ? findMatchingProducts(transcript, params.catalogue) : [],
    };
  } catch (err) {
    logger.warn("gemini voice error", {
      message: err instanceof Error ? err.message : String(err),
    });
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function pcm16ToWav(pcm: Buffer, sampleRate = 24000): Buffer {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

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

export type GeminiSpeechResult = {
  audio: Buffer;
  mimeType: string;
};

/**
 * Generates crisp neural speech using Gemini's native TTS model (default female
 * voice `Despina` for clarity and fluency across English & Telugu).
 */
export async function synthesizeGeminiSpeech(
  text: string,
  language: AssistantLanguage | "auto" = "en",
): Promise<GeminiSpeechResult | null> {
  if (!geminiEnabled()) return null;

  const spoken = cleanTextForTts(text, language);
  if (!spoken) return null;

  const delivery = language === "te" || (language === "auto" && /[\u0C00-\u0C7F]/.test(spoken))
    ? "Speak fluent everyday Vijayawada Telugu. Keep the same relaxed voice and rhythm when saying English car names."
    : "Use natural, conversational Indian English.";
  const speechPrompt = [
    "Read only the transcript aloud, exactly as written. Do not translate or add commentary.",
    delivery,
    "Speak to one customer in a quiet showroom, friendly and conversational, at normal speed. Use connected phrases and natural sentence pauses. Say prices clearly. Avoid announcer emphasis or exaggerated pitch.",
    "Transcript:",
    spoken,
  ].join("\n");

  const model = (env.GEMINI_TTS_MODEL || "gemini-3.8-flash-lite-tts").trim();
  const voiceName = (env.GEMINI_TTS_VOICE || "Despina").trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY.trim())}`;

  const body = {
    contents: [{ parts: [{ text: speechPrompt }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 18_000);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      logger.warn("gemini tts failed", { status: res.status, model, voiceName, detail: errText.slice(0, 220) });
      return null;
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{
            inlineData?: { mimeType?: string; data?: string };
          }>;
        };
      }>;
    };

    const inline = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
    if (!inline?.data) return null;

    const rawMime = (inline.mimeType || "audio/wav").toLowerCase();
    const rawBuf = Buffer.from(inline.data, "base64");

    if (rawMime.includes("l16") || rawMime.includes("pcm")) {
      const rateMatch = rawMime.match(/rate=(\d+)/);
      const rate = rateMatch && rateMatch[1] ? Number.parseInt(rateMatch[1], 10) : 24000;
      return { audio: pcm16ToWav(rawBuf, Number.isFinite(rate) ? rate : 24000), mimeType: "audio/wav" };
    }

    return { audio: rawBuf, mimeType: rawMime.split(";")[0] || "audio/wav" };
  } catch (err) {
    logger.warn("gemini tts error", {
      message: err instanceof Error ? err.message : String(err),
    });
    return null;
  } finally {
    clearTimeout(timer);
  }
}
