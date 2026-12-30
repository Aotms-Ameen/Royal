import { prisma } from "../../lib/prisma";

/**
 * Secure, read-only product tools for the JARVIS assistant.
 *
 * Every tool reads ONLY `PUBLISHED` rows from the live Product table — the same
 * catalogue the storefront serves — and never accepts raw Prisma filters from
 * the caller. Database credentials never leave the server: the browser only
 * sees the normalised, public product fields returned in `toProductCard`.
 */

export type AssistantProduct = {
  id: string;
  slug: string;
  name: string;
  category: string | null;
  summary: string | null;
  description: string | null;
  /** Stored in paise, like the rest of the API. */
  price: number;
  fittingCharge: number;
  stock: number;
  trackStock: boolean;
  featured: boolean;
  image: string | null;
};

export type AvailabilityState = "in_stock" | "low_stock" | "out_of_stock" | "made_to_order";

export type Availability = {
  available: boolean;
  state: AvailabilityState;
  stock: number;
  trackStock: boolean;
  label: string;
};

export type ProductSort = "featured" | "price_asc" | "price_desc" | "name";

export type ToolName =
  | "get_products"
  | "search_products"
  | "get_product_details"
  | "filter_products"
  | "check_product_availability";

export type ProductToolItem = {
  id: string;
  slug: string;
  name: string;
  category: string | null;
  summary: string | null;
  price: number;
  price_paise: number;
  price_label: string;
  fitting_charge: number;
  availability: {
    available: boolean;
    state: AvailabilityState;
    label: string;
    stock: number;
    track_stock: boolean;
  };
  featured: boolean;
  image: string | null;
};

export type ProductToolItemDetails = ProductToolItem & { description: string | null };

export type ProductListResult = {
  total: number;
  count: number;
  offset: number;
  products: ProductToolItem[];
  category?: string | null;
  query?: string;
  filters?: Record<string, unknown>;
  note?: string;
  categories?: string[];
};

export type ProductListOutcome = {
  result: ProductListResult;
  /** Full (unserialised) product rows in result order, for session memory + UI cards. */
  products: AssistantProduct[];
};

export type ToolOutcome = {
  name: ToolName;
  args: Record<string, unknown>;
  result: unknown;
  products: AssistantProduct[];
};

const MAX_TOOL_TAKE = 20;
const DEFAULT_TOOL_TAKE = 8;
const DEFAULT_LOW_STOCK = 5;

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export function formatRupees(paise: number): string {
  return `₹${inr.format(Math.round(paise / 100))}`;
}

export function truncateText(value: string | null | undefined, maxLength: number): string {
  const text = (value ?? "").replace(/\s+/g, " ").trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).trimEnd()}…`;
}

export function getAvailability(
  product: Pick<AssistantProduct, "stock" | "trackStock">,
  lowStockThreshold = DEFAULT_LOW_STOCK,
): Availability {
  if (!product.trackStock) {
    return {
      available: true,
      state: "made_to_order",
      stock: product.stock,
      trackStock: false,
      label: "available on order",
    };
  }

  if (product.stock <= 0) {
    return { available: false, state: "out_of_stock", stock: 0, trackStock: true, label: "out of stock" };
  }

  if (product.stock <= lowStockThreshold) {
    return {
      available: true,
      state: "low_stock",
      stock: product.stock,
      trackStock: true,
      label: "low stock",
    };
  }

  return {
    available: true,
    state: "in_stock",
    stock: product.stock,
    trackStock: true,
    label: "in stock",
  };
}

/** Fresh read of the published catalogue — live prices/stock on every turn. */
export async function loadAssistantCatalogue(): Promise<AssistantProduct[]> {
  const rows = await prisma.product.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take: 1000,
    select: {
      id: true,
      slug: true,
      name: true,
      summary: true,
      description: true,
      category: true,
      price: true,
      fittingCharge: true,
      stock: true,
      trackStock: true,
      featured: true,
      images: true,
    },
  });

  return rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    category: row.category,
    summary: row.summary,
    description: row.description,
    price: row.price,
    fittingCharge: row.fittingCharge,
    stock: row.stock,
    trackStock: row.trackStock,
    featured: row.featured,
    image: row.images.find((src) => typeof src === "string" && src.trim() !== "") ?? null,
  }));
}

export function toToolProduct(product: AssistantProduct, lowStockThreshold = DEFAULT_LOW_STOCK): ProductToolItem {
  const availability = getAvailability(product, lowStockThreshold);

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    summary: truncateText(product.summary, 220) || null,
    price: Math.round(product.price / 100),
    price_paise: product.price,
    price_label: formatRupees(product.price),
    fitting_charge: Math.round(product.fittingCharge / 100),
    availability: {
      available: availability.available,
      state: availability.state,
      label: availability.label,
      stock: availability.stock,
      track_stock: availability.trackStock,
    },
    featured: product.featured,
    image: product.image,
  };
}

export function toToolProductDetails(
  product: AssistantProduct,
  lowStockThreshold = DEFAULT_LOW_STOCK,
): ProductToolItemDetails {
  return {
    ...toToolProduct(product, lowStockThreshold),
    description: truncateText(product.description, 900) || null,
  };
}

/* ────────────────────────────────────────────────────────────────────────────
 * Text matching helpers
 * ──────────────────────────────────────────────────────────────────────────── */

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "am", "was", "were", "be", "been", "being", "of", "for", "in", "on",
  "at", "to", "from", "with", "by", "and", "or", "but", "if", "then", "than",
  "i", "me", "my", "we", "our", "you", "your", "it", "its", "this", "that", "these", "those", "they", "them",
  "do", "does", "did", "have", "has", "had", "can", "could", "would", "should", "will", "shall", "may", "might", "must",
  "what", "which", "who", "whom", "whose", "when", "where", "why", "how", "any", "some", "all", "please", "just",
  "also", "about", "there", "here", "jarvis", "hey", "hi", "hello", "ok", "okay",
  "show", "tell", "give", "list", "find", "search", "get", "need", "want", "looking", "look", "know", "see",
  "check", "buy", "order", "product", "products", "item", "items", "price", "prices", "cost", "costs", "much",
  "many", "detail", "details", "info", "information", "available", "availability", "stock", "under", "below",
  "less", "over", "above", "more", "between", "rupees", "rupee", "rs", "inr", "budget", "upto", "within",
  "around", "cheapest", "cheap", "lowest", "low", "highest", "expensive", "costliest", "best", "top", "only",
  // Nearly every product is for a car, so "car" adds noise to free-text search.
  "car", "cars", "vehicle", "vehicles", "auto",
  // Telugu / romanized leftovers when a query reaches token scoring directly.
  "unnaya", "unnayi", "unnada", "unnadi", "unda", "undo", "enti", "emiti", "edi", "edhi",
  "entha", "enta", "evaru", "ekkada", "ekada", "cheppandi", "cheppu", "chupinchu", "chupandi",
  "chupiyandi", "gurinchi", "gurunchi", "kavali", "kinda", "lopu", "paiga", "minchi", "dhara",
  "rate", "mrp", "sare", "chala", "baga",
  "ధర", "ఎంత", "గురించి", "చెప్పండి", "చూపించు", "ఉందా", "ఉన్నాయా", "స్టాక్", "ఏది", "ఏమిటి",
  "కావాలి", "లోపు", "కింద", "పైగా", "అత్యంత", "చౌకైన", "ఖరీదైన",
]);

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\u0c00-\u0c7f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(" ")
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

export type ScoredProduct = { product: AssistantProduct; score: number };

/**
 * Whole-word match with simple plural tolerance. Substring matching made short
 * tokens noisy (e.g. "car" hitting "CARENS"); this keeps "speaker" matching
 * "Speakers" while ignoring unrelated words that merely contain the token.
 */
function textHasToken(text: string, token: string): boolean {
  if (!text) return false;
  for (const word of text.split(" ")) {
    if (word === token) return true;
    if (word === `${token}s` || word === `${token}es`) return true;
    if (token.endsWith("s") && word === token.slice(0, -1)) return true;
  }
  return false;
}

/** Token-overlap relevance ranking across the live catalogue. */
export function scoreProducts(catalogue: AssistantProduct[], rawQuery: string): ScoredProduct[] {
  const queryNorm = normalizeText(rawQuery);
  const tokens = tokenize(rawQuery);
  if (tokens.length === 0) return [];

  const results: ScoredProduct[] = [];

  for (const product of catalogue) {
    const name = normalizeText(product.name);
    const category = normalizeText(product.category ?? "");
    const summary = normalizeText(product.summary ?? "");
    const description = normalizeText(product.description ?? "");
    const slug = normalizeText(product.slug);

    let score = 0;
    let matched = 0;

    for (const token of tokens) {
      let tokenScore = 0;
      if (textHasToken(name, token)) tokenScore += 6;
      if (textHasToken(category, token)) tokenScore += 4;
      if (textHasToken(slug, token)) tokenScore += 2;
      if (textHasToken(summary, token)) tokenScore += 2;
      if (textHasToken(description, token)) tokenScore += 1;

      if (tokenScore > 0) {
        matched += 1;
        score += tokenScore;
      }
    }

    if (matched === 0) continue;
    if (tokens.length >= 3 && matched < Math.ceil(tokens.length / 2)) continue;

    score *= matched / tokens.length;

    if (queryNorm.length >= 4 && ` ${name} `.includes(` ${queryNorm} `)) score += 12;
    if (category === queryNorm) score += 15;
    if (score < 2) continue;

    results.push({ product, score });
  }

  results.sort((a, b) => b.score - a.score || a.product.price - b.product.price);
  return results;
}

/* ────────────────────────────────────────────────────────────────────────────
 * Category resolution — driven by the categories that actually exist in the DB
 * ──────────────────────────────────────────────────────────────────────────── */

export type CategoryInfo = { name: string; count: number };

export function listCategories(catalogue: AssistantProduct[]): CategoryInfo[] {
  const counts = new Map<string, number>();

  for (const product of catalogue) {
    const category = product.category?.trim();
    if (!category) continue;
    counts.set(category, (counts.get(category) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Everyday words shoppers use for a category. Targets are matched against real DB categories. */
const CATEGORY_SYNONYMS: Record<string, string> = {
  android: "Android Frames",
  androidframe: "Android Frames",
  "android frame": "Android Frames",
  frames: "Android Frames",
  frame: "Android Frames",
  screen: "Android Frames",
  touchscreen: "Android Frames",
  "touch screen": "Android Frames",
  stereo: "Android Frames",
  "android stereo": "Android Frames",
  "music system": "Android Frames",
  infotainment: "Android Frames",
  "head unit": "Android Frames",
  "head units": "Android Frames",
  "android system": "Android Systems",
  "android systems": "Android Systems",
  "android player": "Android Systems",
  speaker: "Car Speakers",
  speakers: "Car Speakers",
  audio: "Car Speakers",
  film: "Car Glass Films",
  films: "Car Glass Films",
  "glass film": "Car Glass Films",
  "glass films": "Car Glass Films",
  "window film": "Car Glass Films",
  "window films": "Car Glass Films",
  "sun film": "Car Glass Films",
  tint: "Car Glass Films",
  "window tint": "Car Glass Films",
  projector: "LED Projectors",
  projectors: "LED Projectors",
  "projector lamp": "LED Projectors",
  "projector lamps": "LED Projectors",
  bulb: "LED Headlight Bulbs",
  bulbs: "LED Headlight Bulbs",
  headlight: "LED Headlight Bulbs",
  headlights: "LED Headlight Bulbs",
  "headlight bulb": "LED Headlight Bulbs",
  "led bulb": "LED Headlight Bulbs",
  "led bulbs": "LED Headlight Bulbs",
  headrest: "Headrests & Cushions",
  headrests: "Headrests & Cushions",
  pillow: "Headrests & Cushions",
  pillows: "Headrests & Cushions",
  cushion: "Headrests & Cushions",
  cushions: "Headrests & Cushions",
  "neck pillow": "Headrests & Cushions",
  "neck pillows": "Headrests & Cushions",
  horn: "Horns",
  horns: "Horns",
  safety: "Safety",
  general: "General Products",
  "general products": "General Products",
  accessories: "General Products",
  "car mats": "Car Mats",
  mats: "Car Mats",
  mat: "Car Mats",
  "floor mats": "Car Mats",
  steering: "Steering Accessories",
  "steering accessories": "Steering Accessories",
  // Telugu category words (spoken/typed via te-IN speech recognition)
  "స్పీకర్": "Car Speakers",
  "స్పీకర్లు": "Car Speakers",
  "స్పీకర్ల": "Car Speakers",
  "ఫిల్మ్": "Car Glass Films",
  "ఫిల్మ్‌లు": "Car Glass Films",
  "గ్లాస్ ఫిల్మ్": "Car Glass Films",
  "ప్రొజెక్టర్": "LED Projectors",
  "ప్రొజెక్టర్లు": "LED Projectors",
  "బల్బ్": "LED Headlight Bulbs",
  "బల్బులు": "LED Headlight Bulbs",
  "ఫ్రేమ్": "Android Frames",
  "ఫ్రేమ్‌లు": "Android Frames",
  "ఫ్రేమ్లు": "Android Frames",
  "హార్న్": "Horns",
  "హార్న్లు": "Horns",
  "హార్న్‌లు": "Horns",
  "పిల్లో": "Headrests & Cushions",
  "పిల్లోలు": "Headrests & Cushions",
  "దిండు": "Headrests & Cushions",
  "దిండ్లు": "Headrests & Cushions",
};

type CategoryKeyword = { keyword: string; category: string; priority: number };

function singularizePhrase(value: string): string {
  return value
    .split(" ")
    .map((token) => (token.length > 3 && token.endsWith("s") && !token.endsWith("ss") ? token.slice(0, -1) : token))
    .join(" ");
}

function buildCategoryKeywords(catalogue: AssistantProduct[]): CategoryKeyword[] {
  const categories = new Map(listCategories(catalogue).map((info) => [normalizeText(info.name), info.name]));
  const keywords: CategoryKeyword[] = [];
  const seen = new Set<string>();

  const add = (keyword: string, target: string, priority: number) => {
    const key = normalizeText(keyword);
    const category = categories.get(normalizeText(target));
    if (!key || !category) return;

    const dedupe = `${key}=>${category}`;
    if (seen.has(dedupe)) return;
    seen.add(dedupe);
    keywords.push({ keyword: key, category, priority });
  };

  for (const name of categories.values()) {
    const norm = normalizeText(name);
    add(norm, name, 3);
    add(singularizePhrase(norm), name, 3);
    add(norm.replace(/\band\b/g, " ").replace(/&/g, " "), name, 3);

    for (const token of norm.split(" ")) {
      if (token.length >= 4 && !["products", "accessories", "systems"].includes(token)) {
        add(token, name, 1);
      }
    }
  }

  for (const [synonym, target] of Object.entries(CATEGORY_SYNONYMS)) {
    add(synonym, target, 2);
  }

  keywords.sort(
    (a, b) => b.keyword.length - a.keyword.length || b.priority - a.priority || a.keyword.localeCompare(b.keyword),
  );
  return keywords;
}

/** Longest category keyword mentioned in free text, e.g. "do you have car glass film". */
export function matchCategory(catalogue: AssistantProduct[], text: string): string | null {
  const norm = normalizeText(text);
  if (!norm) return null;

  const haystacks = [` ${norm} `, ` ${singularizePhrase(norm)} `];
  const keywords = buildCategoryKeywords(catalogue);

  let best: CategoryKeyword | null = null;

  for (const keyword of keywords) {
    const needle = ` ${keyword.keyword} `;
    if (!haystacks.some((haystack) => haystack.includes(needle))) continue;

    if (
      !best ||
      keyword.keyword.length > best.keyword.length ||
      (keyword.keyword.length === best.keyword.length && keyword.priority > best.priority)
    ) {
      best = keyword;
    }
  }

  return best?.category ?? null;
}

export function resolveCategory(catalogue: AssistantProduct[], value: string | null | undefined): string | null {
  const norm = normalizeText(value ?? "");
  if (!norm) return null;

  for (const info of listCategories(catalogue)) {
    if (normalizeText(info.name) === norm) return info.name;
  }

  return matchCategory(catalogue, norm);
}

/* ────────────────────────────────────────────────────────────────────────────
 * Tool argument helpers
 * ──────────────────────────────────────────────────────────────────────────── */

function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  const num =
    typeof value === "number"
      ? value
      : typeof value === "string" && value.trim() !== ""
        ? Number.parseFloat(value)
        : Number.NaN;

  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.trunc(num)));
}

function optionalRupees(value: unknown): number | null {
  const num =
    typeof value === "number"
      ? value
      : typeof value === "string" && value.trim() !== ""
        ? Number.parseFloat(value)
        : Number.NaN;

  if (!Number.isFinite(num) || num < 0) return null;
  return Math.round(num);
}

function optionalString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed === "" ? null : trimmed;
}

function parseSort(value: unknown): ProductSort | null {
  const raw = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (raw === "price_asc" || raw === "price_desc" || raw === "name" || raw === "featured") return raw;
  return null;
}

function sortProducts(items: AssistantProduct[], sort: ProductSort | null): AssistantProduct[] {
  const copy = [...items];

  switch (sort) {
    case "price_asc":
      return copy.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    case "price_desc":
      return copy.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
    case "name":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "featured":
    case null:
    default:
      // Catalogue order is already featured desc, createdAt desc.
      return copy;
  }
}

/** Resolve a product reference by id, slug, exact name, then relevance search. */
export function resolveProduct(catalogue: AssistantProduct[], reference: string | null | undefined): AssistantProduct | null {
  const raw = (reference ?? "").trim();
  if (!raw) return null;

  const byId = catalogue.find((product) => product.id === raw);
  if (byId) return byId;

  const lower = raw.toLowerCase();
  const bySlug = catalogue.find((product) => product.slug.toLowerCase() === lower);
  if (bySlug) return bySlug;

  const norm = normalizeText(raw);
  if (!norm) return null;

  const exactName = catalogue.find((product) => normalizeText(product.name) === norm);
  if (exactName) return exactName;

  const scored = scoreProducts(catalogue, raw);
  const top = scored[0];
  if (top) return top.product;

  return catalogue.find((product) => normalizeText(product.name).includes(norm)) ?? null;
}

/* ────────────────────────────────────────────────────────────────────────────
 * Tools
 * ──────────────────────────────────────────────────────────────────────────── */

function emptyResult(extra: Partial<ProductListResult>): ProductListResult {
  return { total: 0, count: 0, offset: 0, products: [], ...extra };
}

/** get_products(category?, sort?, take?, offset?) */
export function toolGetProducts(
  catalogue: AssistantProduct[],
  args: Record<string, unknown>,
  lowStockThreshold = DEFAULT_LOW_STOCK,
): ProductListOutcome {
  const take = clampInt(args.take, DEFAULT_TOOL_TAKE, 1, MAX_TOOL_TAKE);
  const offset = clampInt(args.offset, 0, 0, 100000);
  const sort = parseSort(args.sort);
  const categoryInput = optionalString(args.category);

  let items = sortProducts(catalogue, sort);
  let category: string | null = null;

  if (categoryInput) {
    category = resolveCategory(catalogue, categoryInput);
    if (!category) {
      return {
        result: emptyResult({
          offset,
          category: null,
          note: `Unknown category "${categoryInput}".`,
          categories: listCategories(catalogue).map((info) => info.name),
        }),
        products: [],
      };
    }
    items = items.filter((product) => (product.category ?? "") === category);
  }

  const slice = items.slice(offset, offset + take);

  return {
    result: {
      total: items.length,
      count: slice.length,
      offset,
      category,
      products: slice.map((product) => toToolProduct(product, lowStockThreshold)),
    },
    products: slice,
  };
}

/** search_products(query, take?, offset?) */
export function toolSearchProducts(
  catalogue: AssistantProduct[],
  args: Record<string, unknown>,
  lowStockThreshold = DEFAULT_LOW_STOCK,
): ProductListOutcome {
  const query = optionalString(args.query) ?? "";
  const take = clampInt(args.take, DEFAULT_TOOL_TAKE, 1, MAX_TOOL_TAKE);
  const offset = clampInt(args.offset, 0, 0, 100000);

  let items: AssistantProduct[] = scoreProducts(catalogue, query).map((entry) => entry.product);

  // "speakers" style queries that don't hit product names still map to a category.
  if (items.length === 0 && query) {
    const category = matchCategory(catalogue, query);
    if (category) {
      items = catalogue.filter((product) => (product.category ?? "") === category);
    }
  }

  const slice = items.slice(offset, offset + take);

  return {
    result: {
      total: items.length,
      count: slice.length,
      offset,
      query,
      products: slice.map((product) => toToolProduct(product, lowStockThreshold)),
      ...(items.length === 0 ? { note: "No published products matched this search." } : {}),
    },
    products: slice,
  };
}

/** get_product_details(product_id) — accepts id, slug or product name. */
export function toolGetProductDetails(
  catalogue: AssistantProduct[],
  args: Record<string, unknown>,
  lowStockThreshold = DEFAULT_LOW_STOCK,
): { result: Record<string, unknown>; products: AssistantProduct[] } {
  const reference = optionalString(args.product_id);
  const product = resolveProduct(catalogue, reference);

  if (!product) {
    return {
      result: {
        found: false,
        query: reference,
        note: "No published product matched this reference.",
        categories: listCategories(catalogue).map((info) => info.name),
      },
      products: [],
    };
  }

  return {
    result: { found: true, product: toToolProductDetails(product, lowStockThreshold) },
    products: [product],
  };
}

/** filter_products(category?, min_price?, max_price?, in_stock_only?, sort?, take?, offset?) */
export function toolFilterProducts(
  catalogue: AssistantProduct[],
  args: Record<string, unknown>,
  lowStockThreshold = DEFAULT_LOW_STOCK,
): ProductListOutcome {
  const take = clampInt(args.take, DEFAULT_TOOL_TAKE, 1, MAX_TOOL_TAKE);
  const offset = clampInt(args.offset, 0, 0, 100000);
  const categoryInput = optionalString(args.category);
  const inStockOnly = args.in_stock_only === true || args.in_stock_only === "true";

  let min = optionalRupees(args.min_price);
  let max = optionalRupees(args.max_price);
  if (min !== null && max !== null && min > max) {
    [min, max] = [max, min];
  }

  const hasPriceFilter = min !== null || max !== null;
  const sort = parseSort(args.sort) ?? (hasPriceFilter ? "price_asc" : "featured");

  let category: string | null = null;
  let items = catalogue;

  if (categoryInput) {
    category = resolveCategory(catalogue, categoryInput);
    if (!category) {
      return {
        result: emptyResult({
          offset,
          category: null,
          filters: {
            category: categoryInput,
            min_price: min,
            max_price: max,
            in_stock_only: inStockOnly,
            sort,
          },
          note: `Unknown category "${categoryInput}".`,
          categories: listCategories(catalogue).map((info) => info.name),
        }),
        products: [],
      };
    }
    items = items.filter((product) => (product.category ?? "") === category);
  }

  if (min !== null) items = items.filter((product) => product.price >= Math.round(min * 100));
  if (max !== null) items = items.filter((product) => product.price <= Math.round(max * 100));
  if (inStockOnly) {
    items = items.filter((product) => getAvailability(product, lowStockThreshold).available);
  }

  items = sortProducts(items, sort);
  const slice = items.slice(offset, offset + take);

  return {
    result: {
      total: items.length,
      count: slice.length,
      offset,
      category,
      filters: {
        category: category ?? null,
        min_price: min,
        max_price: max,
        in_stock_only: inStockOnly,
        sort,
      },
      products: slice.map((product) => toToolProduct(product, lowStockThreshold)),
      ...(items.length === 0 ? { note: "No published products match these filters." } : {}),
    },
    products: slice,
  };
}

/** check_product_availability(product_id) — accepts id, slug or product name. */
export function toolCheckProductAvailability(
  catalogue: AssistantProduct[],
  args: Record<string, unknown>,
  lowStockThreshold = DEFAULT_LOW_STOCK,
): { result: Record<string, unknown>; products: AssistantProduct[] } {
  const reference = optionalString(args.product_id);
  const product = resolveProduct(catalogue, reference);

  if (!product) {
    return {
      result: {
        found: false,
        query: reference,
        note: "No published product matched this reference.",
        categories: listCategories(catalogue).map((info) => info.name),
      },
      products: [],
    };
  }

  const availability = getAvailability(product, lowStockThreshold);

  return {
    result: {
      found: true,
      product: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        category: product.category,
        price: Math.round(product.price / 100),
        price_label: formatRupees(product.price),
      },
      availability: {
        available: availability.available,
        state: availability.state,
        label: availability.label,
        stock: availability.stock,
        track_stock: availability.trackStock,
      },
    },
    products: [product],
  };
}

/* ────────────────────────────────────────────────────────────────────────────
 * LLM tool schema + dispatcher
 * ──────────────────────────────────────────────────────────────────────────── */

const SORT_ENUM = ["featured", "price_asc", "price_desc", "name"];

export const ASSISTANT_TOOL_DEFINITIONS = [
  {
    type: "function" as const,
    function: {
      name: "get_products",
      description:
        "List published products from the live Royal Accessories catalogue, optionally filtered by category.",
      parameters: {
        type: "object",
        properties: {
          category: { type: "string", description: "Category name, e.g. 'Car Speakers' or 'LED Projectors'." },
          sort: { type: "string", enum: SORT_ENUM, description: "Sort order. Defaults to featured." },
          take: { type: "integer", description: "How many products to return (1-20, default 8)." },
          offset: { type: "integer", description: "Pagination offset (default 0)." },
        },
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "search_products",
      description: "Search published products by free-text query (product name, keywords, category).",
      parameters: {
        type: "object",
        properties: {
          query: { type: "string", description: "Words describing the product the customer wants." },
          take: { type: "integer", description: "How many products to return (1-20, default 8)." },
          offset: { type: "integer", description: "Pagination offset (default 0)." },
        },
        required: ["query"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "get_product_details",
      description: "Get full details (description, price, stock) for one published product by id, slug or name.",
      parameters: {
        type: "object",
        properties: {
          product_id: { type: "string", description: "Product id, slug or product name." },
        },
        required: ["product_id"],
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "filter_products",
      description:
        "Filter published products by category and/or price range in Indian rupees (min_price, max_price).",
      parameters: {
        type: "object",
        properties: {
          category: { type: "string", description: "Category name from the live catalogue." },
          min_price: { type: "number", description: "Minimum price in rupees (inclusive)." },
          max_price: { type: "number", description: "Maximum price in rupees (inclusive)." },
          in_stock_only: { type: "boolean", description: "Only return products that can be bought now." },
          sort: { type: "string", enum: SORT_ENUM, description: "Sort order." },
          take: { type: "integer", description: "How many products to return (1-20, default 8)." },
          offset: { type: "integer", description: "Pagination offset (default 0)." },
        },
      },
    },
  },
  {
    type: "function" as const,
    function: {
      name: "check_product_availability",
      description: "Check whether one published product is in stock, low stock, out of stock or made to order.",
      parameters: {
        type: "object",
        properties: {
          product_id: { type: "string", description: "Product id, slug or product name." },
        },
        required: ["product_id"],
      },
    },
  },
];

export function executeAssistantTool(
  name: string,
  rawArgs: unknown,
  catalogue: AssistantProduct[],
  lowStockThreshold = DEFAULT_LOW_STOCK,
): ToolOutcome | null {
  const args =
    rawArgs && typeof rawArgs === "object" && !Array.isArray(rawArgs)
      ? (rawArgs as Record<string, unknown>)
      : {};

  switch (name) {
    case "get_products": {
      const outcome = toolGetProducts(catalogue, args, lowStockThreshold);
      return { name: "get_products", args, result: outcome.result, products: outcome.products };
    }
    case "search_products": {
      const outcome = toolSearchProducts(catalogue, args, lowStockThreshold);
      return { name: "search_products", args, result: outcome.result, products: outcome.products };
    }
    case "get_product_details": {
      const outcome = toolGetProductDetails(catalogue, args, lowStockThreshold);
      return { name: "get_product_details", args, result: outcome.result, products: outcome.products };
    }
    case "filter_products": {
      const outcome = toolFilterProducts(catalogue, args, lowStockThreshold);
      return { name: "filter_products", args, result: outcome.result, products: outcome.products };
    }
    case "check_product_availability": {
      const outcome = toolCheckProductAvailability(catalogue, args, lowStockThreshold);
      return {
        name: "check_product_availability",
        args,
        result: outcome.result,
        products: outcome.products,
      };
    }
    default:
      return null;
  }
}
