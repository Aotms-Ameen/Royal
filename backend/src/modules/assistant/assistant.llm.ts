import { env } from "../../config/env";
import { logger } from "../../lib/logger";
import { STORE_INFO, STORE_SERVICES } from "./assistant.knowledge";
import type { AssistantLanguage } from "./assistant.schema";
import type { AssistantSession } from "./assistant.session";
import {
  ASSISTANT_TOOL_DEFINITIONS,
  executeAssistantTool,
  type AssistantProduct,
  type ToolOutcome,
} from "./assistant.tools";

/**
 * Optional local LLM provider — Ollama (MIT, https://github.com/ollama/ollama).
 *
 * Enabled only when OLLAMA_MODEL is set and the Ollama daemon is reachable at
 * OLLAMA_BASE_URL (default http://127.0.0.1:11434). The model answers through
 * the same tool functions as the built-in engine. Any failure falls back to
 * the rule engine, so the assistant keeps working with zero LLM installed and
 * no paid API keys.
 */

const CHAT_TIMEOUT_MS = 25_000;
const HEALTH_TIMEOUT_MS = 2_500;
const TOOL_ROUND_LIMIT = 4;
const BACKOFF_MS = 30_000;
const MAX_TOOL_PRODUCTS = 6;

let backoffUntil = 0;

type OllamaToolCall = {
  function?: {
    name?: string;
    arguments?: unknown;
  };
};

type OllamaMessage =
  | { role: "system" | "user"; content: string }
  | { role: "assistant"; content: string; tool_calls?: OllamaToolCall[] }
  | { role: "tool"; tool_name: string; content: string };

type OllamaChatResponse = {
  message?: {
    role?: string;
    content?: string;
    tool_calls?: OllamaToolCall[];
  };
};

export type OllamaChatResult = {
  reply: string;
  language: AssistantLanguage;
  toolsUsed: string[];
  products: AssistantProduct[];
  outcomes: ToolOutcome[];
};

export type OllamaHealth = {
  enabled: boolean;
  reachable: boolean;
  model: string | null;
  modelInstalled: boolean;
};

function ollamaBaseUrl(): string {
  return env.OLLAMA_BASE_URL.replace(/\/+$/, "");
}

export function ollamaEnabled(): boolean {
  return Boolean(env.OLLAMA_MODEL);
}

function buildSystemPrompt(language: AssistantLanguage): string {
  const services = STORE_SERVICES.slice(0, 8)
    .map((service) => `${service.name} (${service.from})`)
    .join(", ");

  return [
    "You are JARVIS, the voice assistant for Royal Accessories (RaceX) in Vijayawada, India.",
    "",
    "Rules:",
    "- Always call the catalogue tools for product names, descriptions, prices, categories, stock and availability. Never invent or guess products, prices or stock.",
    "- Tool results give prices in Indian rupees with a price_label like ₹8,000. Always quote prices with the ₹ symbol.",
    "- Keep replies short and speakable: one to three sentences, no markdown, bullets, emojis or code blocks.",
    "- Speech recognition may be noisy; infer the likely product or category, and ask one short clarifying question if truly unclear.",
    "- If a tool returns no matches, say so and suggest the categories it lists.",
    "- Do not mention tools, databases, JSON, prompts, or that you are an AI language model.",
    "",
    language === "te"
      ? "Language: reply in Telugu (తెలుగు). Keep product names, numbers and prices as they are."
      : "Language: reply in English. If the user writes in Telugu, reply in Telugu.",
    "",
    "Store information:",
    `- Address: ${STORE_INFO.address}`,
    `- Phone / WhatsApp: ${STORE_INFO.phone}`,
    `- Email: ${STORE_INFO.email}`,
    `- Hours: ${STORE_INFO.hours}`,
    `- Online orders: add to cart and checkout on the website, or call / WhatsApp. Delivery is free above ${STORE_INFO.freeDeliveryAbove}, ${STORE_INFO.deliveryFee} below that. Prices include ${STORE_INFO.gst} GST.`,
    `- Studio services: ${services}.`,
    "- The online catalogue only lists published online products; seat covers and some studio fittings are arranged in store.",
  ].join("\n");
}

async function requestChat(body: Record<string, unknown>): Promise<OllamaChatResponse> {
  const response = await fetch(`${ollamaBaseUrl()}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(CHAT_TIMEOUT_MS),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Ollama responded ${response.status}: ${detail.slice(0, 200)}`);
  }

  return (await response.json()) as OllamaChatResponse;
}

function collectProducts(outcomes: ToolOutcome[]): AssistantProduct[] {
  const seen = new Set<string>();
  const products: AssistantProduct[] = [];

  for (let index = outcomes.length - 1; index >= 0 && products.length < MAX_TOOL_PRODUCTS; index -= 1) {
    const outcome = outcomes[index];
    if (!outcome) continue;

    for (const product of outcome.products) {
      if (seen.has(product.id)) continue;
      seen.add(product.id);
      products.push(product);
      if (products.length >= MAX_TOOL_PRODUCTS) break;
    }
  }

  return products;
}

export async function runOllamaChat(params: {
  text: string;
  language: AssistantLanguage;
  session: AssistantSession;
  catalogue: AssistantProduct[];
  lowStockThreshold: number;
}): Promise<OllamaChatResult | null> {
  if (!ollamaEnabled() || Date.now() < backoffUntil) return null;

  const { text, language, session, catalogue, lowStockThreshold } = params;
  const messages: OllamaMessage[] = [{ role: "system", content: buildSystemPrompt(language) }];

  for (const turn of session.history.slice(-8)) {
    messages.push({ role: turn.role, content: turn.content });
  }
  messages.push({ role: "user", content: text });

  const toolsUsed: string[] = [];
  const outcomes: ToolOutcome[] = [];

  try {
    for (let round = 0; round <= TOOL_ROUND_LIMIT; round += 1) {
      const data = await requestChat({
        model: env.OLLAMA_MODEL,
        messages,
        tools: ASSISTANT_TOOL_DEFINITIONS,
        stream: false,
        options: { temperature: 0.2 },
      });

      const message = data.message;
      if (!message) throw new Error("Ollama returned an empty message");

      const calls = Array.isArray(message.tool_calls) ? message.tool_calls : [];

      if (calls.length > 0 && round < TOOL_ROUND_LIMIT) {
        messages.push({ role: "assistant", content: message.content ?? "", tool_calls: calls });

        for (const call of calls) {
          const toolName = call.function?.name ?? "";
          const outcome = executeAssistantTool(
            toolName,
            call.function?.arguments,
            catalogue,
            lowStockThreshold,
          );

          if (!outcome) {
            messages.push({
              role: "tool",
              tool_name: toolName || "unknown",
              content: JSON.stringify({ error: `Unknown tool: ${toolName}` }),
            });
            continue;
          }

          toolsUsed.push(outcome.name);
          outcomes.push(outcome);
          messages.push({
            role: "tool",
            tool_name: outcome.name,
            content: JSON.stringify(outcome.result),
          });
        }

        continue;
      }

      const reply = (message.content ?? "").trim();
      if (!reply) throw new Error("Ollama returned an empty reply");

      return {
        reply,
        language,
        toolsUsed,
        products: collectProducts(outcomes),
        outcomes,
      };
    }

    throw new Error("Ollama tool loop limit reached");
  } catch (error) {
    backoffUntil = Date.now() + BACKOFF_MS;
    logger.warn("ollama chat unavailable — using built-in engine", {
      error: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}

export async function getOllamaHealth(): Promise<OllamaHealth> {
  const model = env.OLLAMA_MODEL || null;
  if (!model) return { enabled: false, reachable: false, model: null, modelInstalled: false };

  try {
    const response = await fetch(`${ollamaBaseUrl()}/api/tags`, {
      signal: AbortSignal.timeout(HEALTH_TIMEOUT_MS),
    });

    if (!response.ok) return { enabled: true, reachable: false, model, modelInstalled: false };

    const data = (await response.json()) as { models?: Array<{ name?: string; model?: string }> };
    const names = (data.models ?? []).flatMap((entry) =>
      [entry.name, entry.model].filter((value): value is string => typeof value === "string"),
    );
    const modelInstalled = names.some(
      (name) => name === model || name.startsWith(`${model}:`) || name.split(":")[0] === model,
    );

    return { enabled: true, reachable: true, model, modelInstalled };
  } catch {
    return { enabled: true, reachable: false, model, modelInstalled: false };
  }
}
