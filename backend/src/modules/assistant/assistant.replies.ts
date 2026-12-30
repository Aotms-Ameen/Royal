import type { AssistantLanguage } from "./assistant.schema";
import { STORE_INFO, STORE_SERVICES } from "./assistant.knowledge";
import { formatRupees, getAvailability, truncateText, type AssistantProduct } from "./assistant.tools";

/**
 * Spoken/transcript replies for the rule engine, in English and Telugu.
 * Kept apart from the NLU so wording can be tuned without touching parsing.
 */

export type ListingKind = "list" | "cheapest" | "priciest" | "more";

export type ListingSummary = {
  kind: ListingKind;
  total: number;
  shown: number;
  offset: number;
  category: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  sort: string | null;
  query: string | null;
  /** Products on this page (already sliced by the tool). */
  products: AssistantProduct[];
  /** Cheapest product in the requested scope, used when a price filter matched nothing. */
  cheapestInScope: AssistantProduct | null;
  categories: string[];
  /** True when the user explicitly asked for a list in this turn (not a refinement). */
  explicitList: boolean;
  lowStockThreshold: number;
};

export function buildSuggestions(language: AssistantLanguage): string[] {
  if (language === "te") {
    return [
      "ఏ ప్రొడక్ట్స్ ఉన్నాయి?",
      "₹1,000 లోపు ప్రొడక్ట్స్ చూపించు",
      "అత్యంత చౌకైన ప్రోడక్ట్ ఏది?",
      "స్టోర్ చిరునామా చెప్పండి",
    ];
  }

  return [
    "What products are available?",
    "Show products under ₹1,000",
    "Which product is the cheapest?",
    "Store timings and address",
  ];
}

export function replyGreeting(language: AssistantLanguage): string {
  return language === "te"
    ? "నమస్కారం! ఈరోజు మీకు ఎలా సహాయం చేయగలను? రాయల్ యాక్సెసరీస్ ప్రొడక్ట్స్, ధరలు, స్టాక్ గురించి అడగవచ్చు."
    : "Hello! How can I help you today? I can find products, prices, stock and store details for Royal Accessories.";
}

export function replyHelp(language: AssistantLanguage): string {
  return language === "te"
    ? "నేను జార్విస్, రాయల్ యాక్సెసరీస్ వాయిస్ అసిస్టెంట్. 'ఏ ప్రొడక్ట్స్ ఉన్నాయి', '₹1,000 లోపు ప్రొడక్ట్స్ చూపించు', 'అత్యంత చౌకైన ప్రొడక్ట్ ఏది', 'ఇది స్టాక్‌లో ఉందా' లాంటి ప్రశ్నలు అడగవచ్చు."
    : "I am JARVIS, the Royal Accessories voice assistant. Ask me things like: what products are available, show products under ₹1,000, tell me about a product, is it in stock, or which product is the cheapest.";
}

export function replyThanks(language: AssistantLanguage): string {
  return language === "te"
    ? "ధన్యవాదాలు! మీకు ఇంకేదైనా కావాలంటే చెప్పండి."
    : "You're welcome! Let me know if you need anything else.";
}

export function replyFarewell(language: AssistantLanguage): string {
  return language === "te"
    ? "ధన్యవాదాలు, మళ్ళీ కలుద్దాం! రాయల్ యాక్సెసరీస్, గవర్నర్‌పేట, విజయవాడ."
    : "Goodbye! Visit Royal Accessories in Governorpet, Vijayawada anytime.";
}

export function replyStoreInfo(language: AssistantLanguage): string {
  if (language === "te") {
    return `రాయల్ యాక్సెసరీస్ చిరునామా: ${STORE_INFO.address} ఫోన్ లేదా వాట్సాప్: ${STORE_INFO.phone}. ఈమెయిల్: ${STORE_INFO.email}. రోజూ రాత్రి 9 గంటల వరకు తెరిచి ఉంటుంది, రాకముందు కాల్ చేసి సమయం నిర్ధారించుకోండి.`;
  }

  return `Royal Accessories is at ${STORE_INFO.address} Call or WhatsApp us on ${STORE_INFO.phone}, or email ${STORE_INFO.email}. ${STORE_INFO.hours}.`;
}

export function replyServices(language: AssistantLanguage): string {
  const highlights = STORE_SERVICES.slice(0, 5)
    .map((service) => `${service.name} ${service.from}`)
    .join(", ");

  if (language === "te") {
    return `మా స్టూడియో సర్వీసుల్లో ${highlights} మొదలైనవి ఉన్నాయి. మరిన్ని వివరాలకు లేదా కోట్ కోసం ${STORE_INFO.phone} కి కాల్ చేయండి.`;
  }

  return `Our studio services include ${highlights}, and more. Visit our services page or call ${STORE_INFO.phone} for a quote.`;
}

export function replyOrdering(language: AssistantLanguage): string {
  if (language === "te") {
    return `మా ఆన్‌లైన్ షాప్‌లో ప్రొడక్ట్‌లను కార్ట్‌లో జోడించి చెక్అవుట్ చేయవచ్చు, లేదా ${STORE_INFO.phone} కి కాల్ లేదా వాట్సాప్ చేయండి. ₹2,000 పైన డెలివరీ ఉచితం, అంతకంటే తక్కువకు ${STORE_INFO.deliveryFee}. ధరల్లో ${STORE_INFO.gst} GST చేర్చబడింది.`;
  }

  return `You can order from our online shop by adding products to the cart and checking out, or call or WhatsApp us on ${STORE_INFO.phone}. Delivery is free above ${STORE_INFO.freeDeliveryAbove} and ${STORE_INFO.deliveryFee} below that. Prices include ${STORE_INFO.gst} GST.`;
}

export function replyNoContext(language: AssistantLanguage): string {
  return language === "te"
    ? "మొదట ఏ ప్రోడక్ట్స్ కావాలో చెప్పండి, ఉదాహరణకు '₹1,000 లోపు ప్రొడక్ట్స్ చూపించు'. తర్వాత 'ఇంకా' లేదా 'అది స్టాక్‌లో ఉందా' అని అడగవచ్చు."
    : "Ask me about our products first, for example: show products under ₹1,000. Then you can ask follow-ups like show more, or is it in stock?";
}

export function replyFallback(language: AssistantLanguage, categories: string[]): string {
  const catList = categories.slice(0, 4).join(", ");

  return language === "te"
    ? `అది నాకు సరిగ్గా అర్థం కాలేదు. మీరు ప్రోడక్ట్ పేరు, కేటగిరీ లేదా ధరను చెప్పి అడగవచ్చు — ఉదాహరణకు ${catList}.`
    : `I didn't quite catch that. You can ask me by product name, category or price — for example ${catList}.`;
}

export function replyNotUnderstood(language: AssistantLanguage): string {
  return language === "te"
    ? "క్షమించండి, అర్థం కాలేదు. దయచేసి మళ్ళీ చెప్పండి."
    : "Sorry, I didn't understand that. Could you say it again?";
}

function availabilityTelugu(state: string): string {
  switch (state) {
    case "in_stock":
      return "స్టాక్‌లో ఉంది";
    case "low_stock":
      return "స్టాక్‌లో ఉంది, కానీ తక్కువ యూనిట్లు మాత్రమే మిగిలాయి";
    case "out_of_stock":
      return "స్టాక్‌లో లేదు";
    case "made_to_order":
      return "ఆర్డర్‌పై అందుబాటులో ఉంది";
    default:
      return "అందుబాటులో ఉంది";
  }
}

export function replyDetails(product: AssistantProduct, language: AssistantLanguage, lowStockThreshold: number): string {
  const availability = getAvailability(product, lowStockThreshold);
  const price = formatRupees(product.price);
  const fitting =
    product.fittingCharge > 0
      ? language === "te"
        ? ` ఫిట్టింగ్ ఛార్జ్ ${formatRupees(product.fittingCharge)}.`
        : ` Fitting charge is ${formatRupees(product.fittingCharge)}.`
      : "";

  const snippetSource = (product.summary ?? "").trim() || (product.description ?? "").trim();
  const snippet = truncateText(snippetSource, 240);

  if (language === "te") {
    const categoryPart = product.category ? ` (${product.category})` : "";
    const about = snippet ? ` ${snippet}` : "";
    return `${product.name}${categoryPart} ధర ${price}.${about}${fitting} ఇది ప్రస్తుతం ${availabilityTelugu(availability.state)}.`;
  }

  const categoryPart = product.category ? ` in ${product.category}` : "";
  const about = snippet ? ` ${snippet}` : "";
  return `${product.name}${categoryPart} is priced at ${price}.${about}${fitting} It is currently ${availability.label}.`;
}

export function replyAvailability(
  product: AssistantProduct,
  language: AssistantLanguage,
  lowStockThreshold: number,
): string {
  const availability = getAvailability(product, lowStockThreshold);
  const price = formatRupees(product.price);

  if (language === "te") {
    switch (availability.state) {
      case "out_of_stock":
        return `క్షమించండి, ${product.name} ప్రస్తుతం స్టాక్‌లో లేదు.`;
      case "made_to_order":
        return `${product.name} ఆర్డర్‌పై అందుబాటులో ఉంది, ధర ${price}.`;
      case "low_stock":
        return `${product.name} స్టాక్‌లో ఉంది, కానీ కేవలం ${availability.stock} యూనిట్లు మాత్రమే మిగిలాయి. ధర ${price}.`;
      default:
        return `అవును, ${product.name} స్టాక్‌లో ఉంది. ${availability.stock} యూనిట్లు అందుబాటులో ఉన్నాయి, ధర ${price}.`;
    }
  }

  switch (availability.state) {
    case "out_of_stock":
      return `Sorry, ${product.name} is currently out of stock. It is listed at ${price}.`;
    case "made_to_order":
      return `${product.name} is available on order at ${price}.`;
    case "low_stock":
      return `${product.name} is in stock, but only ${availability.stock} left, priced at ${price}.`;
    default:
      return `Yes, ${product.name} is in stock — ${availability.stock} units available at ${price}.`;
  }
}

export function replyCategoryAvailability(
  category: string,
  total: number,
  availableCount: number,
  language: AssistantLanguage,
): string {
  if (language === "te") {
    return `${category} లో ${total} ప్రొడక్ట్స్ లిస్ట్ చేయబడ్డాయి; అందులో ${availableCount} ప్రస్తుతం అందుబాటులో ఉన్నాయి. ఏ ప్రోడక్ట్ స్టాక్ గురించి అడగాలో చెప్పండి.`;
  }

  return `${category}: ${total} product${total === 1 ? "" : "s"} listed, and ${availableCount} can be ordered right now. Tell me a product name if you want its exact stock.`;
}

function pricePhrase(language: AssistantLanguage, minPrice: number | null, maxPrice: number | null): string {
  const min = minPrice !== null ? formatRupees(Math.round(minPrice * 100)) : null;
  const max = maxPrice !== null ? formatRupees(Math.round(maxPrice * 100)) : null;

  if (language === "te") {
    if (min && max) return `${min} నుండి ${max} మధ్య`;
    if (max) return `${max} లోపు`;
    if (min) return `${min} పైన`;
    return "";
  }

  if (min && max) return `between ${min} and ${max}`;
  if (max) return `under ${max}`;
  if (min) return `above ${min}`;
  return "";
}

function productLine(product: AssistantProduct): string {
  return `${product.name} at ${formatRupees(product.price)}`;
}

function plural(count: number, singular: string, pluralForm: string): string {
  return count === 1 ? singular : pluralForm;
}

export function replyListing(summary: ListingSummary, language: AssistantLanguage): string {
  const {
    kind,
    total,
    shown,
    offset,
    category,
    minPrice,
    maxPrice,
    query,
    products,
    cheapestInScope,
    categories,
    explicitList,
    lowStockThreshold,
  } = summary;

  const top = products.slice(0, kind === "list" ? 3 : shown);
  const listLine = top.map(productLine).join(", ");
  const priceText = pricePhrase(language, minPrice, maxPrice);
  const hasPrice = minPrice !== null || maxPrice !== null;
  const categoryNames = categories.join(", ");
  const scopeEn = category ? (hasPrice ? `${category} products ${priceText}` : `${category} products`) : hasPrice ? `products ${priceText}` : query ? `products matching ${query}` : "products";

  if (language === "te") {
    if (kind === "cheapest" && products[0]) {
      const product = products[0];
      const availability = getAvailability(product, lowStockThreshold);
      const scopeTe = category ? `${category} లో ` : "";
      return `${scopeTe}అత్యంత చౌకైన ప్రొడక్ట్ ${product.name}, ధర ${formatRupees(product.price)}. ఇది ${availabilityTelugu(availability.state)}.`;
    }

    if (kind === "priciest" && products[0]) {
      const product = products[0];
      const availability = getAvailability(product, lowStockThreshold);
      const scopeTe = category ? `${category} లో ` : "";
      return `${scopeTe}అత్యంత ఖరీదైన ప్రొడక్ట్ ${product.name}, ధర ${formatRupees(product.price)}. ఇది ${availabilityTelugu(availability.state)}.`;
    }

    if (kind === "more") {
      if (shown === 0) {
        return `అంతే — నేను కనుగొన్న ${total} ప్రోడక్ట్స్ అన్నీ చూపించాను. వేరే కేటగిరీ లేదా ధరతో అడగండి.`;
      }
      const remaining = Math.max(0, total - offset - shown);
      const more = remaining > 0 ? ` ఇంకా ${remaining} ఉన్నాయి, 'మరిన్ని' అని అడగండి.` : " ఇవి చివరి వరకు ఉన్నాయి.";
      return `ఇంకా ${shown} ప్రోడక్ట్స్: ${listLine}.${more}`;
    }

    if (total === 0) {
      if (cheapestInScope) {
        return `${scopeEn} ప్రోడక్ట్స్ ఏవీ లేవు. ప్రస్తుతం అత్యంత చౌకైనది ${cheapestInScope.name}, ధర ${formatRupees(cheapestInScope.price)}.`;
      }
      return `దానికి సరిపోయే ప్రోడక్ట్ ఆన్‌లైన్ కేటలాగ్‌లో కనిపించలేదు. ప్రస్తుతం మా దగ్గర ${catListText(categories)} వంటి కేటగిరీలు ఉన్నాయి. కేటగిరీ లేదా ధరను చెప్పి అడగండి.`;
    }

    if (!category && !hasPrice && !query) {
      if (summary.sort === "price_asc") {
        return `అత్యంత చౌకైన ప్రొడక్ట్స్: ${listLine}.${total > shown ? " ఇంకా కావాలంటే 'మరిన్ని' అని అడగండి." : ""}`;
      }
      if (summary.sort === "price_desc") {
        return `అత్యధిక ధర కలిగిన ప్రొడక్ట్స్: ${listLine}.${total > shown ? " ఇంకా కావాలంటే 'మరిన్ని' అని అడగండి." : ""}`;
      }
      return `ప్రస్తుతం మా దగ్గర ${total} ప్రొడక్ట్స్ అందుబాటులో ఉన్నాయి. ${catListText(categories)} వంటి కేటగిరీలు ఉన్నాయి. మీకు ఏ కేటగిరీ కావాలి?`;
    }

    let lead: string;
    if (category && hasPrice) {
      lead = `${scopeEn} కింద ${total} ప్రోడక్ట్స్ దొరికాయి.`;
    } else if (category) {
      lead = `${category} లో ${total} ప్రోడక్ట్స్ ఉన్నాయి.`;
    } else if (hasPrice) {
      lead = `${priceText} ${total} ప్రోడక్ట్స్ దొరికాయి.`;
    } else {
      lead = `"${query}" కి సరిపోయే ${total} ప్రోడక్ట్స్ దొరికాయి.`;
    }

    const topLine = shown === 1 && top[0]
      ? ` ${top[0].name}, ధర ${formatRupees(top[0].price)}.`
      : ` టాప్ మ్యాచ్‌లు: ${listLine}.`;
    const moreHint = total > shown && (explicitList || kind === "list") ? " ఇంకా కావాలంటే 'మరిన్ని' అని అడగండి." : "";

    return `${lead}${topLine}${moreHint}`;
  }

  // ── English ──────────────────────────────────────────────────────────────
  if (kind === "cheapest" && products[0]) {
    const product = products[0];
    const availability = getAvailability(product, lowStockThreshold);
    const scope = category ? `The cheapest ${category} product is` : "The cheapest product is";
    const fitting = product.fittingCharge > 0 ? ` Plus a ${formatRupees(product.fittingCharge)} fitting charge.` : "";
    return `${scope} ${product.name} at ${formatRupees(product.price)}. It is currently ${availability.label}.${fitting}`;
  }

  if (kind === "priciest" && products[0]) {
    const product = products[0];
    const availability = getAvailability(product, lowStockThreshold);
    const scope = category ? `The most expensive ${category} product is` : "The most expensive product is";
    return `${scope} ${product.name} at ${formatRupees(product.price)}. It is currently ${availability.label}.`;
  }

  if (kind === "more") {
    if (shown === 0) {
      return `That's all — I've shown all ${total} products I found. Try a different category or price range.`;
    }
    const remaining = Math.max(0, total - offset - shown);
    const more = remaining > 0 ? ` ${remaining} more available — ask me to show more.` : " That's the end of the list.";
    return `Here are ${shown} more ${scopeEn}: ${listLine}. Showing ${offset + 1} to ${offset + shown} of ${total}.${more}`;
  }

  if (total === 0) {
    if (cheapestInScope) {
      return `There are no ${scopeEn} right now. The lowest-priced ${category ?? "product"} is ${cheapestInScope.name} at ${formatRupees(cheapestInScope.price)}.`;
    }
    return `I couldn't find ${category ? category : query ? `anything matching "${query}"` : "any matching products"} in our online catalogue right now. We currently stock ${catListText(categories)}. Ask me about one of these categories or a price range like under ₹1,000.`;
  }

  if (!category && !hasPrice && !query) {
    if (summary.sort === "price_asc") {
      const more = total > shown ? ` ${total} in total — ask me to show more.` : "";
      return `Here are the most affordable products: ${listLine}.${more}`;
    }
    if (summary.sort === "price_desc") {
      const more = total > shown ? ` ${total} in total — ask me to show more.` : "";
      return `Here are the highest-priced products: ${listLine}.${more}`;
    }
    return `We currently have ${total} ${plural(total, "product", "products")} available across ${categories.length} ${plural(categories.length, "category", "categories")} such as ${catListText(categories)}. What category are you interested in?`;
  }

  let lead: string;
  if (category && hasPrice) {
    lead = `I found ${total} ${category} ${plural(total, "product", "products")} ${priceText}.`;
  } else if (category) {
    lead = `We have ${total} ${category} ${plural(total, "product", "products")} listed:`;
  } else if (hasPrice) {
    lead = `I found ${total} ${plural(total, "product", "products")} ${priceText}.`;
  } else {
    lead = `I found ${total} ${plural(total, "product", "products")} matching "${query}".`;
  }

  let topLine: string;
  if (shown === 1 && top[0]) {
    const product = top[0];
    const availability = getAvailability(product, lowStockThreshold);
    topLine = ` ${product.name} is priced at ${formatRupees(product.price)} and is currently ${availability.label}.`;
  } else {
    topLine = ` Top matches: ${listLine}.`;
  }

  const moreHint = total > shown && (explicitList || kind === "list") ? " Ask me to show more." : "";
  return `${lead}${topLine}${moreHint}`;
}

function catListText(categories: string[]): string {
  const picked = categories.slice(0, 3);
  if (picked.length === 0) return "our product range";
  if (picked.length === 1) return picked[0] ?? "our product range";
  const last = picked[picked.length - 1];
  return `${picked.slice(0, -1).join(", ")} and ${last}`;
}
