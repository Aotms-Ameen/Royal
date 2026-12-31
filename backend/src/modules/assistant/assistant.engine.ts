import type { AssistantLanguage } from "./assistant.schema";
import {
  buildSuggestions,
  replyAvailability,
  replyCategoryAvailability,
  replyDetails,
  replyFallback,
  replyFarewell,
  replyGreeting,
  replyHelp,
  replyListing,
  replyNoContext,
  replyOrdering,
  replyServices,
  replyStoreInfo,
  replyThanks,
  type ListingKind,
  type ListingSummary,
} from "./assistant.replies";
import {
  MAX_REMEMBERED_PRODUCTS,
  type AssistantFilters,
  type AssistantIntent,
  type AssistantSession,
} from "./assistant.session";
import {
  getAvailability,
  listCategories,
  matchCategory,
  normalizeText,
  resolveProduct,
  tokenize,
  toolCheckProductAvailability,
  toolFilterProducts,
  toolGetProductDetails,
  toolGetProducts,
  toolSearchProducts,
  type AssistantProduct,
  type ProductListOutcome,
} from "./assistant.tools";

/**
 * Deterministic voice NLU + tool orchestration.
 *
 * This is the zero-dependency provider: it understands product, price,
 * category, availability, follow-up and store-info questions in English and
 * Telugu, and always answers from the live catalogue tools. When a local LLM
 * (Ollama) is configured it takes over; this engine stays as the reliable
 * fallback and as the provider when no LLM is installed.
 */

export type RuleEngineInput = {
  text: string;
  language: AssistantLanguage;
  session: AssistantSession;
  catalogue: AssistantProduct[];
  lowStockThreshold: number;
};

export type RuleEngineResult = {
  reply: string;
  language: AssistantLanguage;
  intent: AssistantIntent;
  products: AssistantProduct[];
  toolsUsed: string[];
  suggestions: string[];
};

const TELUGU_RE = /[\u0C00-\u0C7F]/;
// Telugu spoken through speech recognition sometimes arrives in Latin letters
// ("speakers unnaya", "cheapest edi"); these markers identify it as Telugu.
const ROMANIZED_TELUGU_RE =
  /\b(namaskaram|namaskara|namastey|dhanyavadalu|dhanyavadam|dhanyavaadalu|unnayi|unnaya|unnada|unnadi|chupinchu|chupandi|chupiyandi|cheppandi|cheppu|cheppagalaru|gurinchi|gurunchi|entha|enta|emiti|enti|edi|edhi|evaru|ekkada|ekada|kavali|bagunnava|bagunnara|ela unnaru|ela unnavu|ledu|avunu|sarele|enduku|kanipinchandi|dorkutunda|dorukutunda|chudandi|marinni|inkaa|nuvvu|meeru|emi products|em products|products unnayi|products chupinchu|stock lo|stocklo)\b/;
const PAGE_SIZE = 5;
const CARD_LIMIT = 6;
const SEARCH_MAX_TAKE = 20;

const REFINABLE_INTENTS = new Set<AssistantIntent>(["list", "filter", "search", "more", "availability"]);

export function detectLanguage(text: string, requested: "auto" | "en" | "te"): AssistantLanguage {
  if (requested === "en" || requested === "te") return requested;
  if (TELUGU_RE.test(text)) return "te";
  return ROMANIZED_TELUGU_RE.test(text.toLowerCase()) ? "te" : "en";
}

/* ────────────────────────────────────────────────────────────────────────────
 * Telugu → English vocabulary
 * ──────────────────────────────────────────────────────────────────────────── */

// Telugu is written phonetically, so shoppers say product names in Telugu
// script (డోర్ గార్డ్స్, స్పీకర్లు) while the catalogue is indexed in English.
// Swapping known terms for their English keywords keeps the rest of the
// pipeline (category matching, product search, brand/model search) unchanged.
const TELUGU_PRODUCT_TERMS: Array<[string, string]> = [
  // categories + everyday product nouns
  ["గ్లాస్ ఫిల్మ్స్", "glass film"], ["గ్లాస్ ఫిల్మ్", "glass film"], ["సన్ ఫిల్మ్", "glass film"],
  ["విండో ఫిల్మ్", "glass film"], ["ఫిల్మ్స్", "glass film"], ["ఫిల్మ్‌లు", "glass film"], ["ఫిల్మ్లు", "glass film"], ["ఫిల్మ్", "glass film"],
  ["స్పీకర్స్", "speakers"], ["స్పీకర్లు", "speakers"], ["స్పీకర్ల", "speakers"], ["స్పీకర్", "speakers"],
  ["ప్రొజెక్టర్స్", "projector"], ["ప్రొజెక్టర్లు", "projector"], ["ప్రొజెక్టర్ల", "projector"], ["ప్రొజెక్టర్", "projector"],
  ["హెడ్‌లైట్ బల్బులు", "headlight bulbs"], ["హెడ్‌లైట్ బల్బ్", "headlight bulb"], ["హెడ్‌లైట్", "headlight"], ["హెడ్ లైట్", "headlight"],
  ["బల్బులు", "bulbs"], ["బల్బ్", "bulb"],
  ["ఆండ్రాయిడ్ ఫ్రేమ్స్", "android frames"], ["ఆండ్రాయిడ్ ఫ్రేమ్‌లు", "android frames"], ["ఆండ్రాయిడ్ ఫ్రేమ్లు", "android frames"],
  ["ఆండ్రాయిడ్ ఫ్రేమ్", "android frame"], ["ఫ్రేమ్స్", "android frames"], ["ఫ్రేమ్‌లు", "android frames"], ["ఫ్రేమ్లు", "android frames"], ["ఫ్రేమ్", "android frame"],
  ["ఆండ్రాయిడ్ సిస్టమ్స్", "android systems"], ["ఆండ్రాయిడ్ సిస్టమ్", "android system"], ["ఆండ్రాయిడ్", "android"],
  ["హార్న్స్", "horns"], ["హార్న్‌లు", "horns"], ["హార్న్లు", "horns"], ["హార్న్", "horn"], ["హారన్", "horn"],
  ["నెక్ పిలోస్", "neck pillows"], ["నెక్ పిలో", "neck pillow"], ["నెక్ పిల్లో", "neck pillow"], ["నెక్ రెస్ట్", "neck rest"],
  ["హెడ్ రెస్ట్", "head rest"], ["హెడ్‌రెస్ట్", "headrest"], ["మెమరీ ఫోమ్", "memory foam"],
  ["పిల్లోలు", "pillows"], ["పిల్లో", "pillow"], ["దిండ్లు", "pillows"], ["దిండు", "pillow"],
  ["సీట్ కవర్స్", "seat covers"], ["సీట్ కవర్లు", "seat covers"], ["సీట్ కవర్", "seat cover"],
  ["సీట్ కుషన్స్", "seat cushions"], ["సీట్ కుషన్", "seat cushion"], ["కుషన్స్", "cushions"], ["కుషన్", "cushion"],
  ["బ్యాక్ పిలో", "back pillow"], ["లంబార్", "lumbar"],
  ["ఫ్లోర్ మ్యాట్స్", "floor mats"], ["ఫ్లోర్ మ్యాట్", "floor mat"], ["మ్యాట్స్", "mats"], ["మ్యాట్‌లు", "mats"], ["మ్యాట్లు", "mats"], ["మ్యాట్", "mat"],
  ["డోర్ గార్డ్స్", "door guards"], ["డోర్ గార్డ్‌లు", "door guards"], ["డోర్ గార్డ్లు", "door guards"], ["డోర్ గార్డ్", "door guard"],
  ["డోర్ వైజర్స్", "door visors"], ["డోర్ వైజర్", "door visor"],
  ["ఫింగర్ గార్డ్స్", "finger guards"], ["ఫింగర్ గార్డ్", "finger guard"],
  ["స్టీరింగ్ కంట్రోల్స్", "steering controls"], ["స్టీరింగ్ కంట్రోల్", "steering control"], ["స్టీరింగ్ కవర్", "steering cover"], ["స్టీరింగ్", "steering"],
  ["ఛార్జర్స్", "charger"], ["ఛార్జర్", "charger"],
  ["డాష్ కెమెరా", "dash camera"], ["కెమెరాలు", "camera"], ["కెమెరా", "camera"],
  ["ఫాగ్ లైట్స్", "fog lights"], ["ఫాగ్ లైట్", "fog light"], ["ఫాగ్‌లైట్", "fog light"],
  ["అంబియంట్ లైటింగ్", "ambient lighting"], ["అంబియంట్ లైట్స్", "ambient lighting"],
  ["ఎల్‌ఈడీ లైట్స్", "led lights"], ["ఎల్ఈడీ లైట్స్", "led lights"], ["ఎల్‌ఈడీ లైట్", "led light"], ["ఎల్ఈడీ లైట్", "led light"],
  ["లైట్స్", "lights"], ["లైట్", "light"], ["ఎల్‌ఈడీ", "led"], ["ఎల్ఈడీ", "led"],
  ["వూఫర్స్", "woofers"], ["వూఫర్", "woofer"], ["యాంప్లిఫైయర్", "amplifier"], ["ఆంప్లిఫైయర్", "amplifier"], ["ఆంప్", "amplifier"],
  ["స్పాయిలర్స్", "spoiler"], ["స్పాయిలర్", "spoiler"], ["రూఫ్ రైల్స్", "roof rails"], ["రూఫ్ రైల్", "roof rails"],
  ["ఫుట్ బోర్డ్స్", "foot boards"], ["ఫుట్ బోర్డ్", "foot board"], ["స్టీల్ ఫుట్ స్టెప్స్", "steel foot steps"], ["ఫుట్ స్టెప్స్", "foot steps"], ["ఫుట్ స్టెప్", "foot step"],
  ["క్రోమ్ కిట్", "chrome kit"], ["హ్యాండిల్ క్రోమ్", "handle chrome"], ["మిర్రర్ ఫోల్డింగ్", "mirror folding"], ["మిర్రర్", "mirror"],
  ["డోర్ డ్యాంపింగ్", "door damping"], ["బోనెట్ డ్యాంపింగ్", "bonnet damping"], ["డ్యాంపింగ్", "damping"],
  // car brands + popular models (most catalogue items are car-specific Android Frames)
  ["మారుతి సుజుకి", "maruti suzuki"], ["మారుతీ సుజుకి", "maruti suzuki"], ["మారుతి", "maruti"], ["సుజుకి", "suzuki"],
  ["హ్యుండాయ్", "hyundai"], ["హుండాయ్", "hyundai"], ["కియా", "kia"], ["టాటా", "tata"], ["మహీంద్రా", "mahindra"],
  ["టయోటా", "toyota"], ["టొయోటా", "toyota"], ["హోండా", "honda"], ["ఫోక్స్‌వ్యాగన్", "volkswagen"], ["స్కోడా", "skoda"],
  ["షెవ్రోలే", "chevrolet"], ["నిస్సాన్", "nissan"], ["రినాల్ట్", "renault"], ["జీప్", "jeep"], ["ఫోర్డ్", "ford"],
  ["సిట్రోయెన్", "citroen"], ["మిట్సుబిషి", "mitsubishi"],
  ["అర్బన్ క్రూజర్", "urban cruiser"], ["వాగన్ ఆర్", "wagon r"], ["వాగనార్", "wagon r"],
  ["ఎక్స్‌యూవి 700", "xuv700"], ["ఎక్స్‌యూవి700", "xuv700"], ["ఎక్స్యూవి700", "xuv700"], ["ఎస్-క్రాస్", "s-cross"],
  ["స్విఫ్ట్", "swift"], ["బలేనో", "baleno"], ["బాలేనో", "baleno"], ["క్రెటా", "creta"], ["స్కార్పియో", "scorpio"], ["ఎర్టిగా", "ertiga"],
  ["బ్రెజ్జా", "brezza"], ["బ్రెజా", "brezza"], ["వెన్యూ", "venue"], ["విటారా", "vitara"], ["ఆల్టో", "alto"], ["సెలెరియో", "celerio"],
  ["టియాగో", "tiago"], ["పంచ్", "punch"], ["నెక్సాన్", "nexon"], ["హ్యారియర్", "harrier"], ["సఫారి", "safari"], ["థార్", "thar"],
  ["వెర్నా", "verna"], ["గ్లాంజా", "glanza"], ["ఇనోవా", "innova"], ["ఫార్చ్యూనర్", "fortuner"],
];
// Lookup variants tolerate ZWNJ/ZWJ differences from speech recognition
// ("హెడ్‌లైట్" vs "హెడ్లైట్") and split forms.
const TELUGU_TERM_LIST = TELUGU_PRODUCT_TERMS.flatMap(([telugu, english]) => {
  const variants = new Set([
    telugu,
    telugu.replace(/[\u200c\u200d]/g, ""),
    telugu.replace(/[\u200c\u200d]/g, " ").replace(/\s+/g, " ").trim(),
  ]);
  return Array.from(variants).map((variant) => [variant, english] as [string, string]);
}).sort((a, b) => b[0].length - a[0].length);

export function localizeTelugu(text: string): string {
  if (!TELUGU_RE.test(text)) return text;
  let out = text;
  for (const [telugu, english] of TELUGU_TERM_LIST) {
    if (!out.includes(telugu)) continue;
    out = out.split(telugu).join(` ${english} `);
  }
  return out.replace(/\s+/g, " ").trim();
}

/* ────────────────────────────────────────────────────────────────────────────
 * Text helpers
 * ──────────────────────────────────────────────────────────────────────────── */

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stripWakeWords(text: string): string {
  const wakeWords = [
    "hey naari", "hi naari", "hello naari", "ok naari", "okay naari", "naari",
    "hey nari", "hi nari", "hello nari", "ok nari", "okay nari", "nari",
    "హాయ్ నారి", "హలో నారి", "నమస్కారం నారి", "నారి", "నారీ",
  ];

  let out = text.trim();
  let changed = true;

  while (changed && out) {
    changed = false;
    for (const word of wakeWords) {
      const re = new RegExp(
        `(^|[^a-z0-9\\u0c00-\\u0c7f])${escapeRegex(word)}(?=$|[^a-z0-9\\u0c00-\\u0c7f])`,
        "i",
      );
      const next = out.replace(re, " ").replace(/\s+/g, " ").trim();
      if (next !== out) {
        out = next;
        changed = true;
      }
    }
  }

  return out.replace(/^[\s,.;:!?]+/, "").trim();
}

function removePhrases(text: string, phrases: string[]): string {
  let out = ` ${text} `;
  const sorted = [...phrases].sort((a, b) => b.length - a.length);

  for (const phrase of sorted) {
    if (!phrase.trim()) continue;
    const re = new RegExp(`(^|[\\s,])${escapeRegex(phrase)}(?=$|[\\s,])`, "gi");
    out = out.replace(re, "$1 ");
  }

  return out.replace(/\s+/g, " ").trim();
}

/* ────────────────────────────────────────────────────────────────────────────
 * Price / sort parsing
 * ──────────────────────────────────────────────────────────────────────────── */

type PriceRange = { min: number | null; max: number | null; matched: boolean };

export function parsePriceRange(rawText: string): PriceRange {
  const text = rawText.toLowerCase().replace(/,/g, "");
  const CUR = "(?:₹|rs\\.?|inr)?\\s*";
  const NUM = "(\\d+(?:\\.\\d+)?)\\s*(k|lakh|lac)?";

  const toValue = (value: string | undefined, suffix: string | undefined): number | null => {
    if (!value) return null;
    let num = Number.parseFloat(value);
    if (!Number.isFinite(num)) return null;
    const s = (suffix ?? "").toLowerCase();
    if (s === "k") num *= 1000;
    else if (s === "lakh" || s === "lac") num *= 100000;
    return Math.round(num);
  };

  const buildRange = (a: string | undefined, sa: string | undefined, b: string | undefined, sb: string | undefined) => {
    const first = toValue(a, sa);
    const second = toValue(b, sb);
    if (first === null || second === null) return null;
    return { min: Math.min(first, second), max: Math.max(first, second) };
  };

  const rangePatterns = [
    new RegExp(`(?:between|from)\\s*${CUR}${NUM}\\s*(?:and|to|-|–)\\s*${CUR}${NUM}`),
    new RegExp(`${CUR}${NUM}\\s*(?:to|-|–)\\s*${CUR}${NUM}`),
  ];

  for (const re of rangePatterns) {
    const match = text.match(re);
    if (match) {
      const range = buildRange(match[1], match[2], match[3], match[4]);
      if (range) return { min: range.min, max: range.max, matched: true };
    }
  }

  const maxBefore = new RegExp(
    `(?:under|below|less than|lesser than|cheaper than|lower than|upto|up to|within|max(?:imum)?|budget(?:\\s+of|\\s+is|\\s+around)?|no more than|not more than)\\s*(?:than|of|is|around|:)?\\s*${CUR}${NUM}`,
  );
  const minBefore = new RegExp(
    `(?:over|above|more than|greater than|higher than|starting (?:from|at)|at least|minimum|min|from)\\s*${CUR}${NUM}`,
  );
  const maxAfterTelugu = new RegExp(`${NUM}\\s*(?:రూపాయల?|rupees?|rs)?\\s*(?:లోపు|కింద|తక్కువ|lopu|kinda|takkuva)`);
  const minAfterTelugu = new RegExp(`${NUM}\\s*(?:రూపాయల?|rupees?|rs)?\\s*(?:పైగా|మించి|ఎక్కువ|paiga|minchi|ekkuva)`);

  let min: number | null = null;
  let max: number | null = null;

  const maxMatch = text.match(maxBefore) ?? text.match(maxAfterTelugu);
  if (maxMatch) max = toValue(maxMatch[1], maxMatch[2]);

  const minMatch = text.match(minBefore) ?? text.match(minAfterTelugu);
  if (minMatch) min = toValue(minMatch[1], minMatch[2]);

  if (min === null && max === null) {
    // A bare amount only counts as a budget when it carries a currency marker.
    const bareCurrency = text.match(new RegExp(`(?:₹|rs\\.?|inr)\\s*${NUM}`));
    const bareAfter = text.match(new RegExp(`${NUM}\\s*(?:rupees?|రూపాయలు|రూపాయల)`));
    const value = bareCurrency
      ? toValue(bareCurrency[1], bareCurrency[2])
      : bareAfter
        ? toValue(bareAfter[1], bareAfter[2])
        : null;
    if (value !== null) max = value;
  }

  return { min, max, matched: min !== null || max !== null };
}

function detectSort(rawLower: string): "price_asc" | "price_desc" | null {
  if (
    /(cheapest|lowest price|lowest priced|lowest-priced|least expensive|most affordable|cheapest price|చౌకైన|చౌక|తక్కువ ధర|అత్యంత తక్కువ)/.test(
      rawLower,
    )
  ) {
    return "price_asc";
  }

  if (
    /(most expensive|costliest|highest price|highest priced|priciest|top end|ఖరీదైన|అత్యధిక ధర|ఎక్కువ ధర)/.test(rawLower)
  ) {
    return "price_desc";
  }

  return null;
}

function wantsSingleExtreme(rawLower: string): boolean {
  return (
    /\b(which|what)\b.*\b(cheapest|most expensive|costliest|lowest|highest)\b/.test(rawLower) ||
    /\bthe (cheapest|most expensive|costliest) (product|one|item)\b/.test(rawLower) ||
    /\b(cheapest|costliest|most expensive) (product|one|item)\b/.test(rawLower) ||
    /\b(cheapest|costliest|most expensive)\b.*\b(edi|edhi|emiti|enti)\b/.test(rawLower) ||
    /\b(edi|edhi)\b.*\b(cheapest|costliest|most expensive)\b/.test(rawLower) ||
    /అత్యంత (చౌకైన|ఖరీదైన|తక్కువ ధర కలిగిన) ప్రోడక్ట్/.test(rawLower) ||
    /అత్యంత\s*(?:చౌకైన|ఖరీదైన)\s*ప్ర[ోొ]డక్ట్/.test(rawLower) ||
    /అత్యంత\s*(?:చౌకైనది|ఖరీదైనది|తక్కువ ధర కలిగినది|అధిక ధర కలిగినది)/.test(rawLower) ||
    /(?:^|\s)(?:చౌకైనది|ఖరీదైనది)(?:\s|$)/.test(rawLower)
  );
}

/* ────────────────────────────────────────────────────────────────────────────
 * Intent patterns
 * ──────────────────────────────────────────────────────────────────────────── */

const GREETING_RE =
  /^(hi+|hii+|hello+|hey+|hiya|namaste|namaskaram|namaskar|vanakkam|good (morning|afternoon|evening)|greetings|హలో|హాయ్|నమస్కారం|నమస్తే)(\s+(naari|nari|there|royal|racex))?[\s!,.?]*$/i;
const HOW_ARE_YOU_RE =
  /^(hi|hello|hey|namaste|హలో|హాయ్|నమస్కారం)\b.*\b(how are you|how r u|how are you doing|ఎలా ఉన్నారు)\b/i;
const IDENTITY_RE =
  /(who are you|what are you|your name|what can you do|how can you help|how do you work|what do you do|what can i ask|what all can you do|నీవు ఎవరు|మీరు ఎవరు|నీ పేరు|మీ పేరు|ఏం చేయగలవు|ఎలా సహాయం)/;
const THANKS_RE = /^(thanks|thank you|thank u|thx|dhanyavadam|ధన్యవాదాలు|థాంక్స్)\b/;
const BYE_RE = /^(bye|goodbye|good bye|see you|see ya|ok bye|బై|వీడ్కోలు|మళ్ళీ కలుద్దాం)\b/;
const CONTACT_RE =
  /(contact|phone|call us|whatsapp|address|location|where are you|where is (the |your )?(store|shop)|timings?|hours?|open now|are you open|closing time|what time|email|directions?|reach (the |your )?(store|shop)|చిరునామా|ఫోన్|వాట్సాప్|సంప్రదించ|సమయం|ఎక్కడ|తెరిచి|ఈమెయిల్)/;
// Note: `\b` only recognises [A-Za-z0-9_], so Telugu alternatives are kept
// outside the \b(...)\b group or they would never match.
const SERVICE_RE =
  /\b(services?|studio services?|ppf|paint protection(?: film)?|ceramic(?: coating)?|coating|detailing|wheel alignment|alignment|balancing|sound ?proofing|thar mods?|4x4|4×4|modification|interior upgrades?|lighting upgrades?|performance upgrades?|alloy wheels?)\b|(సేవలు|సర్వీస్|సర్వీసులు)/i;
const ORDER_RE =
  /\b(how (?:do|can|to) (?:i |we |you )?(?:order|buy|purchase)|place (?:an |my )?order|checkout|delivery (?:charge|fee|time|free)|free delivery|shipping|payment options?|cash on delivery|coupon|discount code|warranty|return policy|refund|installation|fitting charges?)\b|(ఆర్డర్|డెలివరీ|షిప్పింగ్|కూపన్|ఇన్‌స్టాలేషన్)/i;
const AVAILABILITY_RE =
  /\b(in stock|in-stock|out of stock|availability|available|stock left|stock of|do you have stock)\b|(అందుబాటులో|స్టాక్‌లో|స్టాక్లో|స్టాక్|ఉందా|ఉన్నాయా|ఉన్నదా)/i;
const LIST_TRIGGER_RE =
  /\b(show|list|display|browse|catalogue|catalog|what products|which products|what do you have|what do you sell|what items|available products|products available|all products|other products|more products)\b|(ఉత్పత్తులు|ప్రొడక్ట్స్|ప్రొడక్ట్‌లు|వస్తువులు|చూపించు|చూపించండి|ఏమి ఉన్నాయి|ఏమున్నాయి|ఏ ప్రొడక్ట్స్|ఏ ప్రొడక్ట్|ఏమిటి ఉన్నాయి)/i;
const SEARCH_TRIGGER_RE =
  /\b(do you have|do you sell|do you keep|have you got|looking for|look for|i need|i want|i'm looking|i am looking|search(?: for)?|find|got any)\b|(ఉందా|ఉన్నాయా|దొరుకుతుందా|కావాలి|వెతుకు)/i;
const PRONOUN_RE =
  /\b(it|its|that|this|that one|this one|them|those|these|the same|same product)\b|(అది|దాని|ఇది)/;
const MORE_RE =
  /^(?:show\s+|give\s+)?(?:me\s+)?(?:more|more products|more items|more options|next|next page|others?|any others?|anything else|what else|more please|ఇంకా|మరిన్ని|మరికొన్ని)(?:\s+(?:products?|items?|options?))?[\s?.!]*$/i;

// Extra Telugu / romanized intent patterns. JS `\b` only recognises
// [A-Za-z0-9_], so Telugu words are kept outside any \b(...)\b group.
const HOW_ARE_YOU_EXTRA_RE =
  /(ఎలా ఉన్నారు|ఎలా ఉన్నావ్|ఎలా ఉన్నావు|బాగున్నారా|బాగున్నావా|ela unnaru|ela unnavu|bagunnava|bagunnara)/i;
const IDENTITY_EXTRA_RE =
  /(నువ్వు ఎవరు|ఎవరు నువ్వు|మీరు ఎవరు|ఏమి చేయగలవు|ఏం చేయగలవు|ఏం చేస్తావు|ఏ పనులు చేయగలవు|nuvvu evaru|meeru evaru|nee peru|mee peru|emi cheyagalavu|em cheyagalavu|em chestavu|ela help chestavu|who r u|what is your name)/i;
const THANKS_EXTRA_RE =
  /^(thanks|thank you|thank u|thank u so much|thanks a lot|thx|dhanyavadam|dhanyavadalu|dhanyavaadalu|chala thanks|ధన్యవాదాలు|ధన్యవాదములు|థాంక్స్|థాంక్యూ)/i;
const BYE_EXTRA_RE =
  /^(ok bye|bye bye|bye|goodbye|good bye|see you|see ya|velthanu|vellipothanu|బై|వీడ్కోలు|మళ్ళీ కలుద్దాం)/i;
const CONTACT_EXTRA_RE =
  /(store ekkada|shop ekkada|ekkada unnaru|ekkada|ekada|open untaya|open unnara|timings|phone number|contact number|store address|అడ్రస్|అడ్రెస్|చిరునామా|లొకేషన్|టైమింగ్స్|టైమింగ్|టైమ్స్|ఎప్పుడు తెరుస్తారు|ఎప్పుడు ఓపెన్|ఓపెన్|క్లోజింగ్|నంబర్|కాంటాక్ట్|ఫోన్ నంబర్|దారి|మ్యాప్|స్టోర్ ఎక్కడ|షాప్ ఎక్కడ)/i;
const ORDER_EXTRA_RE =
  /(order ela|order cheyadam|order cheyali|how to order|how do i order|how can i order|discounts?|offers?|coupons?|warranty|returns?|refund|installation|fitting|delivery|payment|డిస్కౌంట్|డిస్కౌంట్లు|కూపన్లు|కూపన్‌లు|ఆఫర్|ఆఫర్లు|తగ్గింపు|ఫిట్టింగ్|వారంటీ|వారెంటీ|రిటర్న్|రీఫండ్|పేమెంట్|డెలివరీ ఛార్జ్)/i;
const AVAILABILITY_EXTRA_RE =
  /(stock lo|stocklo|unnaya|unnayi|unnada|unnadi|unda|undo|available aa|available ah|ఉందో|ఉన్నాయో|స్టాక్‌లో ఉందా|స్టాక్లో ఉందా)/i;
const LIST_EXTRA_RE =
  /(em products|emi products|em unnayi|emi unnayi|ye products|ye product|products unnayi|products unnaya|chupinchu|chupandi|chupiyandi|kanipinchandi|list cheyi|list cheyandi|ఉత్పత్తులు|ప్రొడక్ట్స్|ప్రోడక్ట్స్|ప్రొడక్ట్‌లు|వస్తువులు|చూపించు|చూపించండి|చూపు|చూపగలవా|చూపిస్తారా|ఏ ప్రొడక్ట్స్|ఏ ప్రోడక్ట్స్|ఏ ప్రొడక్ట్|ఏమి ఉన్నాయి|ఏమున్నాయి|ఏ ఉత్పత్తులు)/i;
const SEARCH_EXTRA_RE =
  /(unnaya|unnayi|unnada|unda|kavali|dorkutunda|dorukutunda|vetuku|kanipinchandi|ఉందా|ఉన్నాయా|దొరుకుతుందా|కావాలి|వెతుకు|కనిపించండి)/i;
const PRONOUN_EXTRA_RE =
  /\b(adi|adhi|idi|idhi|dani|danni|avi)\b|(అది|దాని|దాన్ని|ఇది|ఇదే|అవి|వాటి|దీని)/i;
const MORE_TE_RE =
  /^(?:ఇంకా|మరిన్ని|మరికొన్ని|మరి కొన్ని|ఇంకొన్ని|తర్వాత)(?:\s+(?:ప్రొడక్ట్స్|ప్రోడక్ట్స్|ప్రొడక్ట్‌లు|ప్రొడక్ట్|ఉత్పత్తులు|వస్తువులు|చూపించు|చూపించండి|చూపు|చూపగలవా|చూపిస్తారా|ఉన్నాయా|ఉన్నాయి|కావాలి|ఏమున్నాయి))*[\s?.!]*$/i;
const MORE_ROMAN_RE =
  /^(?:inka|inkaa|marinni|marikonna|malli|next)(?:\s+(?:konni|products?|items?|chupinchu|chupandi|chupiyandi|unnaya|unnayi|unnada|kavali|cheppandi|more))*[\s?.!]*$/i;

const DETAILS_PREFIXES = [
  "tell me more about", "tell me about", "tell me the details of", "tell me the price of",
  "more details about", "more details on", "more about", "details about", "details of",
  "detail about", "detail of", "information about", "information on", "info about", "info on",
  "what is the price of", "what's the price of", "whats the price of", "what is the cost of",
  "what's the cost of", "how much is", "how much does", "how much for", "price of", "cost of",
  "price for", "describe", "specifications of", "specs of", "features of",
  "వివరాలు", "గురించి", "ధర ఎంత", "ఎంత ధర",
];

const QUERY_FILLERS = [
  "do you have", "do you sell", "do you keep", "do you stock", "have you got", "got any",
  "looking for", "look for", "i am looking for", "i'm looking for", "i would like to buy",
  "i would like", "i want to buy", "i want", "i need", "can you show me", "can you find",
  "could you find", "show me", "show us", "tell me about", "tell me", "search for", "search",
  "find me", "find", "give me", "list of", "list", "any", "available", "availability", "please",
  "for me", "what about", "how about", "only", "just", "also", "now", "under", "below",
  "less than", "over", "above", "more than", "between", "cheapest", "costliest",
  "most expensive", "lowest price", "highest price", "price", "prices", "cost", "details",
  "detail", "in stock", "stock", "products", "product", "items", "item", "options", "option",
  "of", "the", "a", "an", "for", "to", "from", "me", "my", "i", "we", "you", "your",
  "ఏమి ఉన్నాయి", "ఏమున్నాయి", "ఏ ప్రోడక్ట్స్", "ఏ ప్రోడక్ట్", "ఉత్పత్తులు", "ప్రొడక్ట్స్", "ప్రొడక్ట్స్", "ప్రొడక్ట్", "ప్రోడక్ట్",
  "ప్రోడక్ట్స్", "వస్తువులు", "అత్యంత", "చౌకైన", "చౌక", "చౌకగా", "ఖరీదైన", "ఏది", "ఏమిటి", "కనిష్ట", "అత్యధిక",
  "స్టాక్", "స్టాక్లో", "స్టాక్‌లో", "ఉన్నది", "ఎక్కడ",
  "చూపించు", "చూపించండి", "చెప్పండి", "చెప్పు", "కావాలి", "ఉందా", "ఉన్నాయా", "ఉన్నాయి", "దొరుకుతుందా",
  "ఎన్ని", "ధర", "ఎంత", "లోపు", "కింద", "పైగా", "మించి", "ఎక్కువ", "తక్కువ", "మరియు", "నాకు", "మీరు",
  "మీ", "దయచేసి", "ఏ", "ఏమి", "ఈ", "ఆ", "ఒక", "నారి",
  // Telugu + romanized function words left after vocabulary localisation.
  "గురించి", "వివరాలు", "వివరములు", "ఉంది", "ఉంటాయి", "ఉంటుంది", "ఉన్న", "ఉంటే", "ఉండే",
  "లో", "లోని", "కి", "కు", "ను", "ని", "తో", "కోసం", "పై", "ఏవి", "ఏదైనా", "ఏమైనా",
  "ఇంకా", "మరిన్ని", "మరికొన్ని", "చూపు", "చూపగలవా", "చూపిస్తారా", "చెప్పగలరా", "చెప్పగలవా",
  "కావాలంటే", "అవసరం", "ఎవరు", "ఎప్పుడు", "ఎలా", "ధరలు", "రేటు", "రేట్", "ప్రైస్", "కాస్ట్",
  "రూపాయలు", "రూపాయల", "చాలా", "బాగా", "నువ్వు", "నేను", "మనం", "అన్నీ", "ఏవైనా",
  "దొరుకుతాయి", "దొరుకుతాయా", "వెతుకుతున్నాను", "కొనాలి", "ఇవ్వండి", "ఇవ్వు",
  "చౌకైనది", "చౌకైనవి", "ఖరీదైనది", "ఖరీదైనవి", "తక్కువ ధర", "తక్కువ ధర కలిగిన", "అధిక ధర",
  "అత్యధిక", "ఉన్నది", "ఉన్నదా", "ఉన్నాయా", "ఉన్నాయి", "ఉందా", "సరే", "అవును", "ఓకే",
  "em", "emi", "ye", "ee", "aa", "oka", "unnaya", "unnayi", "unda", "undo", "unnada", "unnadi",
  "enti", "emiti", "edi", "edhi", "idhi", "adhi", "idi", "adi", "evaru", "ekkada", "ekada",
  "entha", "enta", "enni", "cheppandi", "cheppu", "chupinchu", "chupandi", "chupiyandi",
  "gurinchi", "gurunchi", "kavali", "nenu", "naaku", "meeru", "mee", "nuvvu", "neevu",
  "kinda", "lopu", "paiga", "minchi", "takkuva", "ekkuva", "dhara", "rate", "koni", "konni",
  "chala", "baga", "cheyi", "cheyandi", "chudu", "chudandi", "dorkutunda", "dorukutunda",
  "kanipinchandi", "chupistara", "cheppagalaru", "avasaram", "matrame", "kuda", "kani", "ok", "okay",
];

const CONTEXT_REFERENCES = new Set([
  "it", "its", "that", "this", "that one", "this one", "them", "they", "those", "these",
  "the same", "same", "same product", "the product", "product", "first", "first one",
  "second", "second one", "third", "third one", "fourth", "fourth one", "fifth", "fifth one",
  "last", "last one", "1st", "2nd", "3rd", "4th", "5th", "అది", "ఇది", "దాని",
]);

const EXTRA_CONTEXT_REFERENCES = new Set([
  "adi", "adhi", "idi", "idhi", "dani", "danni", "avi",
  "అది", "ఇది", "దాని", "దాన్ని", "అవి", "వాటి", "దీని",
]);

const GENERIC_TARGET_RE =
  /^(it|its|that|this|that one|this one|them|they|those|these|the product|product|products|items?|available|availability|stock|in stock|price|prices|cost|details?|info|information|options?|all|the same|same|anything|something|more|adi|adhi|idi|idhi|dani|danni|avi|అది|ఇది|దాని|దాన్ని|అవి|వాటి|దీని)$/;

function isContextReference(target: string): boolean {
  const value = target.trim();
  if (!value) return false;
  if (CONTEXT_REFERENCES.has(value) || EXTRA_CONTEXT_REFERENCES.has(value)) return true;
  return (
    /^(first|second|third|fourth|fifth|sixth|1st|2nd|3rd|4th|5th|last)( (one|product|item))?$/.test(value) ||
    /^(modati|rendava|moodava|naalugava|aidava|chivari)( (product|one))?$/.test(value) ||
    /^(మొదటి|రెండవ|మూడవ|నాలుగవ|ఐదవ|చివరి)(\s+(ప్రో|ప్రొ)?డక్ట్)?$/.test(value) ||
    /^(number|no) ?\d{1,2}$/.test(value)
  );
}

function isGenericTarget(target: string): boolean {
  const value = target.trim();
  if (!value) return true;
  if (GENERIC_TARGET_RE.test(value)) return true;
  return tokenize(value).length === 0 && !isContextReference(value);
}

function resolveOrdinal(text: string): number | null {
  const map: Array<[RegExp, number]> = [
    [/\b(first|1st)\b/i, 1],
    [/\b(second|2nd)\b/i, 2],
    [/\b(third|3rd)\b/i, 3],
    [/\b(fourth|4th)\b/i, 4],
    [/\b(fifth|5th)\b/i, 5],
    [/\b(sixth|6th)\b/i, 6],
    [/(మొదటి|modati)/i, 1],
    [/(రెండవ|rendava)/i, 2],
    [/(మూడవ|moodava)/i, 3],
    [/(నాలుగవ|naalugava)/i, 4],
    [/(ఐదవ|aidava)/i, 5],
  ];

  for (const [re, index] of map) {
    if (re.test(text)) return index;
  }

  const numeric = text.match(/\b(?:number|no\.?|#)\s*(\d{1,2})\b/);
  if (numeric?.[1]) return Number.parseInt(numeric[1], 10);

  if (/\b(last|final)\b/i.test(text) || /(చివరి|chivari)/.test(text)) return -1;
  return null;
}

function stripAvailabilityExtras(target: string): string {
  return removePhrases(target, [
    "stock lo", "stocklo", "lo", "unnaya", "unnayi", "unnada", "unnadi", "unda", "undo", "kavali",
    "అది", "ఇది", "దాని", "దాన్ని", "అవి", "వాటి", "ఉందో", "ఉన్నాయో", "ఉన్నది", "ఉండేది",
    "స్టాక్‌లో", "స్టాక్లో", "ఉందా", "ఉన్నాయా", "ఉంది", "గురించి", "వివరాలు", "ధర", "ఎంత",
    "అందుబాటులో", "ఉన్నాయి", "ఉన్నదా", "అవునా", "ఏమి",
  ])
    .replace(/[^a-z0-9\u0c00-\u0c7f\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractDetailsTarget(matchText: string): { matched: boolean; target: string } {
  // Telugu / romanized topic marker: "door guards గురించి చెప్పండి", "door guards gurinchi cheppandi".
  const topic = matchText.match(/^(.+?)\s*(?:గురించి|gurinchi|gurunchi|వివరాలు|వివరములు)(?:\s+.*)?$/);
  if (topic?.[1]) {
    const target = normalizeReference(topic[1].replace(/^(?:the|a|an)\s+/g, "").trim());
    if (target && (!isGenericTarget(target) || isContextReference(target))) return { matched: true, target };
  }

  // Suffix form: "door guards ధర ఎంత?", "model 62c price", "door guards rate entha".
  const priceSuffix = matchText.match(
    /^(?:what is the |what's the |whats the )?(.+?)\s+(?:price|cost|rate|mrp|ధర|ప్రైస్|రేట్|రేటు|వెల|కాస్ట్)(?:\s+(?:of|ఎంత|ఎంత ఉంది|ఏమిటి|ఎంతో|entha|enta|enti|emiti|cheppandi|cheppu))?\s*(?:of)?\s*$/,
  );
  if (priceSuffix?.[1]) {
    const target = normalizeReference(
      priceSuffix[1]
        .replace(/^(?:the|a|an)\s+/g, "")
        .replace(/\s+(?:ఎంత|entha|enta)$/i, "")
        .trim(),
    );
    if (target && (!isGenericTarget(target) || isContextReference(target))) return { matched: true, target };
  }

  // Telugu "how much": "door guards ఎంత?", "door guards entha".
  const howMuch = matchText.match(/^(.+?)\s+(?:ఎంత|entha|enta)\s*(?:ఉంది|ఏమిటి|ఉన్నది|enti|emiti)?\s*$/);
  if (howMuch?.[1]) {
    const target = normalizeReference(howMuch[1].replace(/^(?:the|a|an)\s+/g, "").trim());
    if (target && (!isGenericTarget(target) || isContextReference(target))) return { matched: true, target };
  }

  const prefixes = [...DETAILS_PREFIXES].sort((a, b) => b.length - a.length);

  for (const prefix of prefixes) {
    const index = matchText.indexOf(prefix);
    if (index < 0) continue;

    const before = index === 0 ? " " : (matchText[index - 1] ?? " ");
    const prefixFirst = prefix[0] ?? "";
    if (/[a-z0-9\u0c00-\u0c7f]/.test(prefixFirst) && /[a-z0-9\u0c00-\u0c7f]/.test(before)) continue;

    const afterIndex = index + prefix.length;
    const after = matchText[afterIndex] ?? " ";
    const prefixLast = prefix[prefix.length - 1] ?? "";
    if (/[a-z0-9\u0c00-\u0c7f]/.test(prefixLast) && /[a-z0-9]/.test(after)) continue;

    const rest = matchText
      .slice(afterIndex)
      .trim()
      .replace(/^(?:the|a|an|product|item|of|about|for)\s+/g, "")
      .trim();

    return { matched: true, target: normalizeReference(rest) };
  }

  // Suffix form: "model 62c price", "door guards cost"
  const suffix = matchText.match(/^(?:what is the |what's the |whats the )?(.+?)\s+(price|cost|rate|ధర)\s*(?:of)?\s*$/);
  if (suffix?.[1]) {
    const target = normalizeReference(suffix[1].replace(/^(?:the|a|an)\s+/g, "").trim());
    if (target && (!isGenericTarget(target) || isContextReference(target))) return { matched: true, target };
  }

  return { matched: false, target: "" };
}

function normalizeReference(value: string): string {
  return value
    .toLowerCase()
    .replace(/[?!.,;:()"']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractAvailabilityTarget(matchText: string): string {
  const drop = [
    "is", "are", "am", "do you have", "do you keep", "do you sell", "does", "do", "the", "a", "an",
    "this", "that", "these", "those", "it", "its", "they", "them", "in stock", "in-stock",
    "out of stock", "available", "availability", "stock", "have", "has", "got", "left",
    "how many", "units", "there", "of", "for", "please", "show", "tell", "me", "about",
    "check", "status", "current", "currently", "still", "product", "products", "item", "items",
    "any", "you", "what", "which",
    "ఉందా", "ఉన్నాయా", "ఉన్నాయి", "స్టాక్", "స్టాక్లో", "స్టాక్‌లో", "అందుబాటులో", "ఉంది", "అవునా", "ఏమి", "ఉన్నదా",
    "ఉత్పత్తి", "ప్రొడక్ట్", "ప్రొడక్ట్స్", "ఈ", "ఆ", "ఒక",
  ];

  return removePhrases(matchText, drop)
    .replace(/[^a-z0-9\u0c00-\u0c7f\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildSearchQuery(text: string, category: string | null, stripNumbers: boolean): string {
  let query = ` ${text
    .toLowerCase()
    .replace(/[?!.,;:()"']/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

  const fillers = [...QUERY_FILLERS];
  if (category) {
    fillers.push(normalizeText(category));
    for (const word of normalizeText(category).split(" ")) {
      if (word.length > 1 && !["and", "the"].includes(word)) fillers.push(word);
    }
  }

  query = removePhrases(query, fillers);
  query = query.replace(/₹\s*\d[\d,.]*\s*(k|lakh|lac)?/gi, " ");
  query = query.replace(/\b(?:rs\.?|inr|rupees?)\b/gi, " ");
  query = query.replace(/(?:రూపాయలు|రూపాయల|రూపాయి)/g, " ");
  if (stripNumbers) query = query.replace(/\b\d[\d,.]*\s*(k|lakh|lac)?\b/gi, " ");

  return query.replace(/\s+/g, " ").trim();
}

/* ────────────────────────────────────────────────────────────────────────────
 * Tool runners
 * ──────────────────────────────────────────────────────────────────────────── */

type ListingRun = {
  toolName: "get_products" | "search_products" | "filter_products";
  total: number;
  products: AssistantProduct[];
};

function applySort(items: AssistantProduct[], sort: string | null): AssistantProduct[] {
  const copy = [...items];
  if (sort === "price_desc") return copy.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
  if (sort === "price_asc") return copy.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
  if (sort === "name") return copy.sort((a, b) => a.name.localeCompare(b.name));
  return copy;
}

function runFilters(
  catalogue: AssistantProduct[],
  filters: AssistantFilters,
  lowStockThreshold: number,
  offset: number,
  take: number,
): ListingRun {
  const hasPrice = filters.minPrice !== null || filters.maxPrice !== null;

  if (filters.mode === "search" && filters.query) {
    if (!hasPrice) {
      const outcome = toolSearchProducts(catalogue, { query: filters.query, take, offset }, lowStockThreshold);
      return { toolName: "search_products", total: outcome.result.total, products: outcome.products };
    }

    // Search + price: fetch the ranked pool, then apply the price window.
    const outcome: ProductListOutcome = toolSearchProducts(
      catalogue,
      { query: filters.query, take: SEARCH_MAX_TAKE, offset: 0 },
      lowStockThreshold,
    );

    let items = outcome.products;
    if (filters.minPrice !== null) items = items.filter((p) => p.price >= Math.round((filters.minPrice ?? 0) * 100));
    if (filters.maxPrice !== null) items = items.filter((p) => p.price <= Math.round((filters.maxPrice ?? 0) * 100));
    items = applySort(items, filters.sort);
    const slice = items.slice(offset, offset + take);

    return { toolName: "search_products", total: items.length, products: slice };
  }

  if (filters.category || hasPrice || filters.inStockOnly || filters.sort) {
    const outcome = toolFilterProducts(
      catalogue,
      {
        category: filters.category ?? undefined,
        min_price: filters.minPrice ?? undefined,
        max_price: filters.maxPrice ?? undefined,
        in_stock_only: filters.inStockOnly,
        sort: filters.sort ?? undefined,
        take,
        offset,
      },
      lowStockThreshold,
    );

    return { toolName: "filter_products", total: outcome.result.total, products: outcome.products };
  }

  const outcome = toolGetProducts(catalogue, { take, offset }, lowStockThreshold);
  return { toolName: "get_products", total: outcome.result.total, products: outcome.products };
}

/* ────────────────────────────────────────────────────────────────────────────
 * Rule engine entry point
 * ──────────────────────────────────────────────────────────────────────────── */

export function runRuleEngine(input: RuleEngineInput): RuleEngineResult {
  const { session, catalogue, lowStockThreshold } = input;
  const language = input.language;

  const spoken = localizeTelugu(stripWakeWords(input.text));
  const lower = spoken.toLowerCase();
  // Keep commas/decimals (price parsing needs them); drop only sentence punctuation.
  const cleaned = lower.replace(/[?!;]+/g, " ").replace(/\s+/g, " ").trim();

  const categories = listCategories(catalogue).map((info) => info.name);
  const suggestions = buildSuggestions(language);

  const finish = (
    intent: AssistantIntent,
    reply: string,
    products: AssistantProduct[] = [],
    toolsUsed: string[] = [],
  ): RuleEngineResult => {
    session.lastIntent = intent;
    return {
      reply,
      language,
      intent,
      products: products.slice(0, CARD_LIMIT),
      toolsUsed,
      suggestions,
    };
  };

  const rememberProduct = (product: AssistantProduct) => {
    session.lastProductId = product.id;
    if (session.lastProducts.length === 0) session.lastProducts = [product];
  };

  // ── 0. Empty after wake-word or plain greeting ──────────────────────────
  if (!cleaned || GREETING_RE.test(cleaned) || HOW_ARE_YOU_RE.test(lower) || HOW_ARE_YOU_EXTRA_RE.test(lower)) {
    return finish("greeting", replyGreeting(language));
  }

  // ── 1. Meta intents ─────────────────────────────────────────────────────
  if (IDENTITY_RE.test(cleaned) || IDENTITY_EXTRA_RE.test(cleaned) || /^(help|help me|what should i ask|commands)$/.test(cleaned)) {
    return finish("help", replyHelp(language));
  }
  if (THANKS_RE.test(cleaned) || THANKS_EXTRA_RE.test(cleaned)) return finish("thanks", replyThanks(language));
  if (BYE_RE.test(cleaned) || BYE_EXTRA_RE.test(cleaned)) return finish("farewell", replyFarewell(language));
  if (CONTACT_RE.test(cleaned) || CONTACT_EXTRA_RE.test(cleaned)) return finish("store_info", replyStoreInfo(language));
  if (ORDER_RE.test(cleaned) || ORDER_EXTRA_RE.test(cleaned)) return finish("ordering", replyOrdering(language));

  const categoryMatch = matchCategory(catalogue, cleaned);

  if (SERVICE_RE.test(cleaned) && !categoryMatch) {
    return finish("services", replyServices(language));
  }

  // ── 2. Signals ──────────────────────────────────────────────────────────
  const price = parsePriceRange(cleaned);
  const hasPrice = price.matched;
  const sort = detectSort(cleaned);
  const singleExtreme = wantsSingleExtreme(cleaned);
  const hasPronoun = PRONOUN_RE.test(cleaned) || PRONOUN_EXTRA_RE.test(cleaned);
  const queryText = buildSearchQuery(cleaned, categoryMatch, hasPrice);
  const queryTokens = tokenize(queryText);
  const wantsListing = LIST_TRIGGER_RE.test(cleaned) || LIST_EXTRA_RE.test(cleaned);
  const wantsSearch = SEARCH_TRIGGER_RE.test(cleaned) || SEARCH_EXTRA_RE.test(cleaned);
  const wantsMore =
    MORE_RE.test(cleaned) ||
    MORE_TE_RE.test(cleaned) ||
    MORE_ROMAN_RE.test(cleaned) ||
    /^(show|list|display)\s+(me\s+)?(some\s+)?more\b/i.test(cleaned);

  const resolveContextProduct = (): AssistantProduct | null => {
    const ordinal = resolveOrdinal(cleaned);
    const list = session.lastProducts;

    if (ordinal !== null && list.length > 0) {
      const index = ordinal === -1 ? list.length - 1 : ordinal - 1;
      const picked = list[index];
      if (picked) return picked;
    }

    if (session.lastProductId) {
      const found = catalogue.find((product) => product.id === session.lastProductId);
      if (found) return found;
    }

    return list[0] ?? null;
  };

  // ── 3. Product details ──────────────────────────────────────────────────
  const details = extractDetailsTarget(cleaned);
  if (details.matched && details.target) {
    const target = details.target;

    if (isContextReference(target)) {
      const product = resolveContextProduct();
      if (product) {
        const outcome = toolGetProductDetails(catalogue, { product_id: product.id }, lowStockThreshold);
        const found = outcome.products[0];
        if (found) {
          rememberProduct(found);
          return finish(
            "details",
            replyDetails(found, language, lowStockThreshold),
            [found],
            ["get_product_details"],
          );
        }
      }
      return finish("details", replyNoContext(language));
    }

    if (!isGenericTarget(target)) {
      const outcome = toolGetProductDetails(catalogue, { product_id: target }, lowStockThreshold);
      const product = outcome.products[0];

      if (product) {
        rememberProduct(product);
        return finish(
          "details",
          replyDetails(product, language, lowStockThreshold),
          [product],
          ["get_product_details"],
        );
      }

      // No exact match — try a relevance search and list what is similar.
      const searchOutcome = toolSearchProducts(
        catalogue,
        { query: target, take: PAGE_SIZE, offset: 0 },
        lowStockThreshold,
      );

      if (searchOutcome.products.length > 0) {
        const filters: AssistantFilters = {
          mode: "search",
          category: null,
          minPrice: null,
          maxPrice: null,
          sort: null,
          query: target,
          inStockOnly: false,
        };
        session.lastFilters = filters;
        session.lastCategory = null;
        session.lastProducts = searchOutcome.products.slice(0, MAX_REMEMBERED_PRODUCTS);
        session.lastOffset = searchOutcome.products.length;
        session.lastProductId = null;

        const summary: ListingSummary = {
          kind: "list",
          total: searchOutcome.result.total,
          shown: searchOutcome.products.length,
          offset: 0,
          category: null,
          minPrice: null,
          maxPrice: null,
          sort: null,
          query: target,
          products: searchOutcome.products,
          cheapestInScope: null,
          categories,
          explicitList: true,
          lowStockThreshold,
        };

        return finish("search", replyListing(summary, language), searchOutcome.products, ["search_products"]);
      }

      const summary: ListingSummary = {
        kind: "list",
        total: 0,
        shown: 0,
        offset: 0,
        category: null,
        minPrice: null,
        maxPrice: null,
        sort: null,
        query: target,
        products: [],
        cheapestInScope: null,
        categories,
        explicitList: true,
        lowStockThreshold,
      };
      session.lastFilters = {
        mode: "search",
        category: null,
        minPrice: null,
        maxPrice: null,
        sort: null,
        query: target,
        inStockOnly: false,
      };
      session.lastProducts = [];
      session.lastOffset = 0;
      session.lastProductId = null;

      return finish("details", replyListing(summary, language), [], ["get_product_details", "search_products"]);
    }
  }

  // ── 4. Availability ─────────────────────────────────────────────────────
  const isGenericAvailabilityQuestion =
    /\bwhat\b.*\b(products?|items?)\b.*\bavailable\b/i.test(cleaned) ||
    /\b(available|list)\s+(products?|items?)\b/i.test(cleaned);
  const isAvailabilityIntent =
    (AVAILABILITY_RE.test(cleaned) || AVAILABILITY_EXTRA_RE.test(cleaned)) &&
    !wantsMore &&
    !isGenericAvailabilityQuestion &&
    (!wantsListing || hasPronoun || /\b(is|are)\s+(it|they|this|that)\b/.test(cleaned));

  if (isAvailabilityIntent) {
    const target = stripAvailabilityExtras(extractAvailabilityTarget(cleaned));
    const categoryTarget = target && !isContextReference(target) ? matchCategory(catalogue, target) : null;
    const leftoverAfterCategory =
      target && categoryTarget ? tokenize(buildSearchQuery(target, categoryTarget, false)) : [];
    const pureCategoryTarget = Boolean(categoryTarget) && leftoverAfterCategory.length === 0;
    const wantsContext =
      !target ||
      isContextReference(target) ||
      (hasPronoun && /^(?:it|that|this|them|those|these)$/.test(target));

    const answerCategoryAvailability = (category: string): RuleEngineResult => {
      const outcome = toolFilterProducts(catalogue, { category, take: SEARCH_MAX_TAKE }, lowStockThreshold);
      const items = catalogue.filter((product) => product.category === category);
      const availableCount = items.filter(
        (product) => getAvailability(product, lowStockThreshold).available,
      ).length;

      session.lastFilters = {
        mode: "filter",
        category,
        minPrice: null,
        maxPrice: null,
        sort: null,
        query: null,
        inStockOnly: false,
      };
      session.lastCategory = category;
      session.lastProducts = items.slice(0, MAX_REMEMBERED_PRODUCTS);
      session.lastOffset = items.length;
      session.lastProductId = null;

      return finish(
        "availability",
        replyCategoryAvailability(category, outcome.result.total, availableCount, language),
        outcome.products,
        ["filter_products"],
      );
    };

    if (categoryTarget && pureCategoryTarget) {
      return answerCategoryAvailability(categoryTarget);
    }

    if (!wantsContext && target) {
      const product = resolveProduct(catalogue, target);
      if (product) {
        const outcome = toolCheckProductAvailability(catalogue, { product_id: product.id }, lowStockThreshold);
        const found = outcome.products[0];
        if (found) {
          rememberProduct(found);
          return finish(
            "availability",
            replyAvailability(found, language, lowStockThreshold),
            [found],
            ["check_product_availability"],
          );
        }
      }

      if (categoryTarget) {
        return answerCategoryAvailability(categoryTarget);
      }
    }

    if (wantsContext) {
      const product = resolveContextProduct();
      if (product) {
        const outcome = toolCheckProductAvailability(catalogue, { product_id: product.id }, lowStockThreshold);
        const found = outcome.products[0];
        if (found) {
          rememberProduct(found);
          return finish(
            "availability",
            replyAvailability(found, language, lowStockThreshold),
            [found],
            ["check_product_availability"],
          );
        }
      }
    }

    // Availability question with no product/category and no context to fall back on.
    return finish("availability", replyNoContext(language));
  }

  // ── 5. "Show me more" pagination ────────────────────────────────────────
  if (wantsMore) {
    const filters = session.lastFilters;

    if (filters) {
      const offset = session.lastOffset;
      const run = runFilters(catalogue, filters, lowStockThreshold, offset, PAGE_SIZE);

      if (run.total > 0) {
        const summary: ListingSummary = {
          kind: "more",
          total: run.total,
          shown: run.products.length,
          offset,
          category: filters.category,
          minPrice: filters.minPrice,
          maxPrice: filters.maxPrice,
          sort: filters.sort,
          query: filters.query,
          products: run.products,
          cheapestInScope: null,
          categories,
          explicitList: true,
          lowStockThreshold,
        };

        if (run.products.length > 0) {
          session.lastProducts = run.products;
          session.lastOffset = offset + run.products.length;
          session.lastProductId = null;
        }

        return finish("more", replyListing(summary, language), run.products, [run.toolName]);
      }
    }

    return finish("more", replyNoContext(language));
  }

  // ── 6. Listing / filtering / searching ──────────────────────────────────
  const previousListing =
    Boolean(session.lastFilters) &&
    session.lastIntent !== null &&
    REFINABLE_INTENTS.has(session.lastIntent) &&
    !categoryMatch &&
    queryTokens.length === 0 &&
    (hasPrice || sort !== null);

  let filters: AssistantFilters;

  if (previousListing && session.lastFilters) {
    const base = session.lastFilters;
    filters = {
      ...base,
      minPrice: price.min ?? base.minPrice,
      maxPrice: price.max ?? base.maxPrice,
      sort: sort ?? base.sort,
    };
  } else if (categoryMatch) {
    filters = {
      mode: "filter",
      category: categoryMatch,
      minPrice: price.min,
      maxPrice: price.max,
      sort,
      query: null,
      inStockOnly: false,
    };
  } else if (queryTokens.length > 0) {
    filters = {
      mode: "search",
      category: null,
      minPrice: price.min,
      maxPrice: price.max,
      sort,
      query: queryText,
      inStockOnly: false,
    };
  } else if (hasPrice || sort) {
    filters = {
      mode: "filter",
      category: null,
      minPrice: price.min,
      maxPrice: price.max,
      sort,
      query: null,
      inStockOnly: false,
    };
  } else if (wantsListing || wantsSearch) {
    filters = {
      mode: "all",
      category: null,
      minPrice: null,
      maxPrice: null,
      sort: null,
      query: null,
      inStockOnly: false,
    };
  } else {
    return finish("fallback", replyFallback(language, categories));
  }

  const kind: ListingKind =
    singleExtreme && sort === "price_asc"
      ? "cheapest"
      : singleExtreme && sort === "price_desc"
        ? "priciest"
        : "list";
  const take = kind === "cheapest" || kind === "priciest" ? 1 : PAGE_SIZE;

  const run = runFilters(catalogue, filters, lowStockThreshold, 0, take);

  let cheapestInScope: AssistantProduct | null = null;
  if (run.total === 0 && filters.mode === "filter" && (filters.minPrice !== null || filters.maxPrice !== null)) {
    const scope = filters.category
      ? catalogue.filter((product) => product.category === filters.category)
      : catalogue;
    if (scope.length > 0) {
      cheapestInScope = scope.reduce((lowest, product) => (product.price < lowest.price ? product : lowest));
    }
  }

  const visibleProducts =
    run.products.length > 0 ? run.products : cheapestInScope ? [cheapestInScope] : [];

  if (run.total > 0) {
    session.lastFilters = filters;
    session.lastCategory = filters.category;
    session.lastProducts = run.products.slice(0, MAX_REMEMBERED_PRODUCTS);
    session.lastOffset = run.products.length;
    session.lastProductId = kind === "cheapest" || kind === "priciest" ? (run.products[0]?.id ?? null) : null;
  } else {
    session.lastFilters = filters;
    session.lastCategory = filters.category;
    session.lastProducts = [];
    session.lastOffset = 0;
    session.lastProductId = null;
  }

  const summary: ListingSummary = {
    kind,
    total: run.total,
    shown: run.products.length,
    offset: 0,
    category: filters.category,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    sort: filters.sort,
    query: filters.query,
    products: run.products,
    cheapestInScope,
    categories,
    explicitList: wantsListing || wantsSearch || hasPrice || categoryMatch !== null || singleExtreme,
    lowStockThreshold,
  };

  const intent: AssistantIntent = filters.mode === "search" ? "search" : filters.mode === "all" ? "list" : "filter";

  return finish(intent, replyListing(summary, language), visibleProducts, [run.toolName]);
}
