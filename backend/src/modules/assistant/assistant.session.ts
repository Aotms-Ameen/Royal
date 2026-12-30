import type { AssistantProduct } from "./assistant.tools";

/**
 * Short-lived in-memory conversation memory.
 *
 * Good enough for a single API process: follow-up questions ("what about under
 * ₹500?", "is it in stock?") resolve against the products and filters from the
 * previous turn. Sessions expire after 30 minutes of inactivity.
 */

export type AssistantIntent =
  | "greeting"
  | "help"
  | "thanks"
  | "farewell"
  | "store_info"
  | "services"
  | "ordering"
  | "details"
  | "availability"
  | "list"
  | "filter"
  | "search"
  | "more"
  | "fallback"
  | "llm";

export type ListingMode = "all" | "filter" | "search";

export type AssistantFilters = {
  mode: ListingMode;
  category: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  sort: string | null;
  query: string | null;
  inStockOnly: boolean;
};

export type ConversationTurn = {
  role: "user" | "assistant";
  content: string;
  at: number;
};

export type AssistantSession = {
  id: string;
  language: "en" | "te";
  history: ConversationTurn[];
  lastIntent: AssistantIntent | null;
  lastProducts: AssistantProduct[];
  lastOffset: number;
  lastProductId: string | null;
  lastFilters: AssistantFilters | null;
  lastCategory: string | null;
  turns: number;
  createdAt: number;
  updatedAt: number;
};

const SESSION_TTL_MS = 30 * 60 * 1000;
const MAX_SESSIONS = 500;
const MAX_HISTORY = 12;
export const MAX_REMEMBERED_PRODUCTS = 60;

const sessions = new Map<string, AssistantSession>();

function pruneSessions(now: number): void {
  for (const [id, session] of sessions) {
    if (now - session.updatedAt > SESSION_TTL_MS) sessions.delete(id);
  }

  while (sessions.size > MAX_SESSIONS) {
    const oldestKey = sessions.keys().next().value;
    if (typeof oldestKey !== "string") break;
    sessions.delete(oldestKey);
  }
}

export function getOrCreateSession(id: string): AssistantSession {
  const now = Date.now();
  const existing = sessions.get(id);

  if (existing) {
    if (now - existing.updatedAt <= SESSION_TTL_MS) {
      existing.updatedAt = now;
      // Refresh recency so the oldest-key eviction drops idle sessions first.
      sessions.delete(id);
      sessions.set(id, existing);
      return existing;
    }
    sessions.delete(id);
  }

  const session: AssistantSession = {
    id,
    language: "en",
    history: [],
    lastIntent: null,
    lastProducts: [],
    lastOffset: 0,
    lastProductId: null,
    lastFilters: null,
    lastCategory: null,
    turns: 0,
    createdAt: now,
    updatedAt: now,
  };

  sessions.set(id, session);
  pruneSessions(now);
  return session;
}

export function recordTurn(session: AssistantSession, role: ConversationTurn["role"], content: string): void {
  const now = Date.now();
  session.history.push({ role, content, at: now });

  if (session.history.length > MAX_HISTORY) {
    session.history.splice(0, session.history.length - MAX_HISTORY);
  }

  if (role === "user") session.turns += 1;
  session.updatedAt = now;
}

export function resetSession(id: string): void {
  sessions.delete(id);
}
