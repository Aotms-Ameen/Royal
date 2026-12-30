import { randomUUID } from "node:crypto";
import { getSettings } from "../settings/settings.service";
import { detectLanguage, runRuleEngine } from "./assistant.engine";
import { geminiEnabled, runGeminiChat, runGeminiVoiceChat } from "./assistant.gemini";
import { getOllamaHealth, ollamaEnabled, runOllamaChat } from "./assistant.llm";
import { buildSuggestions } from "./assistant.replies";
import type { AssistantChatInput, AssistantLanguage, AssistantVoiceInput } from "./assistant.schema";
import {
  getOrCreateSession,
  MAX_REMEMBERED_PRODUCTS,
  recordTurn,
  type AssistantFilters,
  type AssistantIntent,
  type AssistantSession,
} from "./assistant.session";
import {
  formatRupees,
  getAvailability,
  loadAssistantCatalogue,
  truncateText,
  type AssistantProduct,
  type ToolName,
  type ToolOutcome,
} from "./assistant.tools";

/** Public product card returned to the storefront widget (no private fields). */
export type AssistantProductCard = {
  id: string;
  slug: string;
  name: string;
  category: string | null;
  summary: string | null;
  price: number;
  priceLabel: string;
  fittingChargeLabel: string | null;
  available: boolean;
  availabilityState: string;
  availabilityLabel: string;
  stock: number;
  trackStock: boolean;
  image: string | null;
  url: string;
};

export type AssistantChatResponse = {
  sessionId: string;
  reply: string;
  language: AssistantLanguage;
  provider: "gemini" | "ollama" | "rules";
  intent: AssistantIntent;
  products: AssistantProductCard[];
  suggestions: string[];
  toolsUsed: ToolName[];
  generatedAt: string;
};

export type AssistantStatus = {
  ok: true;
  provider: "gemini" | "ollama" | "rules";
  llm: {
    enabled: boolean;
    reachable: boolean;
    model: string | null;
    modelInstalled: boolean;
  };
  features: {
    languages: string[];
    productTools: ToolName[];
  };
};

const CARD_LIMIT = 6;
const LISTING_TOOLS = new Set<string>(["get_products", "search_products", "filter_products"]);
const DETAIL_TOOLS = new Set<string>(["get_product_details", "check_product_availability"]);

export function toProductCard(product: AssistantProduct, lowStockThreshold: number): AssistantProductCard {
  const availability = getAvailability(product, lowStockThreshold);

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    summary: truncateText(product.summary, 140) || null,
    price: product.price,
    priceLabel: formatRupees(product.price),
    fittingChargeLabel: product.fittingCharge > 0 ? formatRupees(product.fittingCharge) : null,
    available: availability.available,
    availabilityState: availability.state,
    availabilityLabel: availability.label,
    stock: availability.stock,
    trackStock: availability.trackStock,
    image: product.image,
    url: `#/product/${encodeURIComponent(product.slug)}`,
  };
}

function toOptionalNumber(value: unknown): number | null {
  const num =
    typeof value === "number"
      ? value
      : typeof value === "string" && value.trim() !== ""
        ? Number.parseFloat(value)
        : Number.NaN;
  return Number.isFinite(num) && num >= 0 ? num : null;
}

function filtersFromOutcome(outcome: ToolOutcome): AssistantFilters {
  const args = outcome.args;
  const rawCategory = typeof args.category === "string" && args.category.trim() !== "" ? args.category.trim() : null;

  let resolvedCategory: string | null = rawCategory;
  if (outcome.result && typeof outcome.result === "object" && "category" in outcome.result) {
    const value = (outcome.result as { category?: unknown }).category;
    if (typeof value === "string" && value.trim() !== "") resolvedCategory = value;
  }

  const minPrice = toOptionalNumber(args.min_price);
  const maxPrice = toOptionalNumber(args.max_price);
  const sort = typeof args.sort === "string" ? args.sort : null;
  const query = typeof args.query === "string" && args.query.trim() !== "" ? args.query.trim() : null;

  const mode: AssistantFilters["mode"] =
    outcome.name === "search_products"
      ? "search"
      : outcome.name === "filter_products" || resolvedCategory !== null || minPrice !== null || maxPrice !== null || sort !== null
        ? "filter"
        : "all";

  return {
    mode,
    category: resolvedCategory,
    minPrice,
    maxPrice,
    sort,
    query,
    inStockOnly: args.in_stock_only === true,
  };
}

/**
 * Keep follow-up context usable after an LLM turn, so rule-based follow-ups
 * ("show more", "is it in stock?") still resolve once the model is offline.
 */
function applyToolOutcomesToSession(
  session: AssistantSession,
  outcomes: ToolOutcome[],
  products: AssistantProduct[],
): void {
  const lastListing = [...outcomes].reverse().find((outcome) => LISTING_TOOLS.has(outcome.name));
  const lastDetail = [...outcomes]
    .reverse()
    .find((outcome) => DETAIL_TOOLS.has(outcome.name) && outcome.products[0]);

  session.lastProducts = products.slice(0, MAX_REMEMBERED_PRODUCTS);
  session.lastOffset = products.length;
  session.lastProductId = lastDetail?.products[0]?.id ?? null;

  if (lastListing) {
    const filters = filtersFromOutcome(lastListing);
    const argsOffset = toOptionalNumber(lastListing.args.offset) ?? 0;
    session.lastFilters = filters;
    session.lastCategory = filters.category;
    session.lastOffset = argsOffset + lastListing.products.length;
  }
}

export async function handleAssistantChat(input: AssistantChatInput): Promise<AssistantChatResponse> {
  const session = getOrCreateSession(input.sessionId ?? randomUUID());
  const [catalogue, settings] = await Promise.all([loadAssistantCatalogue(), getSettings()]);
  const lowStockThreshold = settings.inventory.lowStockThreshold;
  const language = detectLanguage(input.message, input.language);

  let reply: string;
  let provider: "gemini" | "ollama" | "rules" = "rules";
  let intent: AssistantIntent;
  let products: AssistantProduct[];
  let toolsUsed: string[];
  let suggestions: string[];

  const geminiResult =
    geminiEnabled()
      ? await runGeminiChat({
          text: input.message,
          language,
          session,
          catalogue,
          lowStockThreshold,
        })
      : null;

  const llmResult =
    !geminiResult && ollamaEnabled() && catalogue.length > 0
      ? await runOllamaChat({
          text: input.message,
          language,
          session,
          catalogue,
          lowStockThreshold,
        })
      : null;

  if (geminiResult) {
    provider = "gemini";
    reply = geminiResult.reply;
    intent = "llm";
    products = geminiResult.products;
    toolsUsed = [];
    suggestions = buildSuggestions(geminiResult.language);
  } else if (llmResult) {
    provider = "ollama";
    reply = llmResult.reply;
    intent = "llm";
    products = llmResult.products;
    toolsUsed = llmResult.toolsUsed;
    suggestions = buildSuggestions(llmResult.language);
    applyToolOutcomesToSession(session, llmResult.outcomes, llmResult.products);
  } else {
    const result = runRuleEngine({
      text: input.message,
      language,
      session,
      catalogue,
      lowStockThreshold,
    });
    reply = result.reply;
    intent = result.intent;
    products = result.products;
    toolsUsed = result.toolsUsed;
    suggestions = result.suggestions;
  }

  session.language = language;
  recordTurn(session, "user", input.message);
  recordTurn(session, "assistant", reply);

  return {
    sessionId: session.id,
    reply,
    language,
    provider,
    intent,
    products: products.slice(0, CARD_LIMIT).map((product) => toProductCard(product, lowStockThreshold)),
    suggestions,
    toolsUsed: Array.from(new Set(toolsUsed)) as ToolName[],
    generatedAt: new Date().toISOString(),
  };
}

export async function handleAssistantVoice(input: AssistantVoiceInput): Promise<AssistantChatResponse & { transcript: string }> {
  const session = getOrCreateSession(input.sessionId ?? randomUUID());
  const [catalogue, settings] = await Promise.all([loadAssistantCatalogue(), getSettings()]);
  const lowStockThreshold = settings.inventory.lowStockThreshold;

  const voiceResult = await runGeminiVoiceChat({
    audioBase64: input.audioBase64,
    mimeType: input.mimeType,
    language: input.language,
    session,
    catalogue,
    lowStockThreshold,
  });

  if (!voiceResult || !voiceResult.transcript) {
    const lang: AssistantLanguage = input.language === "te" ? "te" : "en";
    return {
      sessionId: session.id,
      transcript: "",
      reply:
        lang === "te"
          ? "సరిగ్గా వినిపించలేదు. దయచేసి మళ్లీ మాట్లాడండి."
          : "I couldn't hear clearly — please tap the mic and speak again.",
      language: lang,
      provider: "gemini",
      intent: "llm",
      products: [],
      suggestions: buildSuggestions(lang),
      toolsUsed: [],
      generatedAt: new Date().toISOString(),
    };
  }

  session.language = voiceResult.language;
  recordTurn(session, "user", voiceResult.transcript);
  recordTurn(session, "assistant", voiceResult.reply);

  return {
    sessionId: session.id,
    transcript: voiceResult.transcript,
    reply: voiceResult.reply,
    language: voiceResult.language,
    provider: "gemini",
    intent: "llm",
    products: voiceResult.products.slice(0, CARD_LIMIT).map((product) => toProductCard(product, lowStockThreshold)),
    suggestions: buildSuggestions(voiceResult.language),
    toolsUsed: [],
    generatedAt: new Date().toISOString(),
  };
}

export async function getAssistantStatus(): Promise<AssistantStatus> {
  const health = await getOllamaHealth();

  return {
    ok: true,
    provider: geminiEnabled()
      ? "gemini"
      : health.enabled && health.reachable && health.modelInstalled
        ? "ollama"
        : "rules",
    llm: health,
    features: {
      languages: ["en", "te"],
      productTools: [
        "get_products",
        "search_products",
        "get_product_details",
        "filter_products",
        "check_product_availability",
      ],
    },
  };
}
