/**
 * Shared SEO data used by BOTH the build-time prerenderer (Node) and the
 * browser runtime. Keep this file free of Node/browser-only imports.
 *
 * All business facts below come from the verified business details supplied in
 * SEO MASTER PROMPT.md and the live catalogue. Do not add unverified specs,
 * prices, opening hours or geo coordinates.
 */

export const BUSINESS = {
  name: "Royal Car Accessories",
  alternateName: ["ROYAL ACCESSORIES", "RaceX"],
  brandName: "RaceX",
  tagline: "Super Heat Control. Super Clarity.",
  specialty: "Premium automotive window films and advanced automotive glazing technology",
  phoneDisplay: "63099 41111",
  phoneTel: "+916309941111",
  email: "royalaccessories7712racex@gmail.com",
  streetAddress: "#2B, Beside New Andhra Hospital, Beside 5th Number Bus Stop",
  locality: "Governorpet",
  city: "Vijayawada",
  region: "Andhra Pradesh",
  postalCode: "520002",
  country: "IN",
  fullAddress:
    "#2B, Beside New Andhra Hospital, Beside 5th Number Bus Stop, Governorpet, Vijayawada – 520002, Andhra Pradesh, India",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Royal+Car+Accessories,+2B,+Beside+New+Andhra+Hospital,+Beside+5th+Number+Bus+Stop,+Governorpet,+Vijayawada+520002,+Andhra+Pradesh",
  logoPath: "/assets/logo/racex-logo.png",
  ogImagePath: "/assets/logo/racex-logo-og.jpg?v=20261231r",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  locale: "en_IN",
  language: "en-IN",
  currency: "INR",
};

/** Answer-engine FAQ set — rendered visibly on the homepage AND emitted as FAQPage JSON-LD. */
export const FAQS = [
  {
    q: "What are automotive window films?",
    a: "Automotive window films are thin, optical-grade laminates applied to a car's glass to manage solar heat, ultraviolet radiation and glare while keeping the view clear. RaceX window films from Royal Car Accessories are installed on side and rear glass, with fitment confirmed for your specific vehicle at the Vijayawada studio.",
  },
  {
    q: "What are the benefits of automotive window films?",
    a: "Quality films reduce cabin heat load, block a high share of ultraviolet radiation, cut glare, help protect interior trims and upholstery from fading, and add daytime privacy. RaceX films are built for solar heat control with optical clarity so night driving stays comfortable.",
  },
  {
    q: "What is the difference between carbon-infused and nano-ceramic films?",
    a: "RaceX RXG is a carbon-infused film with a 3-year stated warranty, while RXC is a nano-ceramic film with a 5-year stated warranty. Carbon-infused films use carbon particles for heat and glare control at an accessible price point; nano-ceramic films use ceramic nano-particles for strong infrared rejection and clarity. Both RaceX films are non-metallic, are stated to block up to 99% of UV rays and reject up to 89% of infrared rays.",
  },
  {
    q: "How do automotive films help reduce solar heat?",
    a: "The sun's heat reaches the cabin mainly as visible light and infrared radiation. Solar-control films reject a portion of infrared energy and absorb or reflect part of the visible spectrum, so less heat enters through the glass and the air-conditioning system has less work to do.",
  },
  {
    q: "How does UV protection work?",
    a: "Ultraviolet radiation carries little heat but causes interior fading and skin exposure. UV-blocking window films capture UV rays before they pass through the glass, helping protect dashboards, seats and occupants. RaceX films are stated to block up to 99% of UV rays.",
  },
  {
    q: "What is infrared rejection?",
    a: "Infrared (IR) radiation is the invisible part of sunlight that carries most of the heat. Infrared rejection describes how much of that IR energy a film prevents from passing through glass. Higher IR rejection generally means less radiant heat inside the car, although total heat control also depends on visible light transmission and film construction.",
  },
  {
    q: "Do non-metallic films affect GPS connectivity?",
    a: "No. RaceX carbon-infused (RXG) and nano-ceramic (RXC) films are non-metallic, so they do not use the metal layers that can weaken GPS, mobile signal, Wi-Fi or keyless-entry reception. That makes them a practical choice for modern connected cars.",
  },
  {
    q: "How should automotive window films be maintained?",
    a: "Follow the fitter's curing advice, which usually means keeping windows rolled up and avoiding cleaning for the first few days after installation. After that, clean with a soft microfibre cloth and a mild soap-and-water solution. Avoid ammonia-based glass cleaners, abrasive pads and sharp scrapers, which can scratch the film surface.",
  },
  {
    q: "How do I select the appropriate RaceX film?",
    a: "Compare RXG and RXC by warranty period, heat-rejection expectations, visibility at night and budget. RXC nano-ceramic is the premium pick for stronger infrared rejection and clarity with a 5-year stated warranty; RXG carbon-infused is the value-focused 3-year option. Share your car model and usage with the studio so fitment and permitted visible-light transmission can be confirmed.",
  },
  {
    q: "Where is Royal Car Accessories located in Vijayawada?",
    a: "Royal Car Accessories is at #2B, Beside New Andhra Hospital, Beside 5th Number Bus Stop, Governorpet, Vijayawada – 520002, Andhra Pradesh. Call 63099 41111 or email royalaccessories7712racex@gmail.com to confirm availability and book a fitting slot.",
  },
  {
    q: "Are automotive window films legal in India?",
    a: "Indian vehicle glazing is regulated under the Central Motor Vehicles Rules and applicable standards, which specify permitted visible light transmission and other conditions. UV rejection or infrared rejection on its own does not make an installation road-legal. Royal Car Accessories confirms permitted film options for your vehicle and explains compliance before fitting; this information is technical and not legal advice.",
  },
];

export function normalizeSiteUrl(raw) {
  const value = String(raw || "").trim() || "https://royal-accessories.example";
  return value.replace(/\/+$/, "");
}

export function absoluteUrl(siteUrl, pathname) {
  const base = normalizeSiteUrl(siteUrl);
  const p = String(pathname || "/");
  if (/^https?:\/\//i.test(p)) return p;
  return base + (p.startsWith("/") ? p : "/" + p);
}

export function truncate(text, max = 158) {
  const clean = String(text == null ? "" : text)
    .replace(/\s+/g, " ")
    .trim();
  if (clean.length <= max) return clean;
  let cut = clean.slice(0, max - 1);
  // Prefer a word boundary when one is close to the limit.
  const lastSpace = cut.lastIndexOf(" ");
  if (lastSpace > max - 22) cut = cut.slice(0, lastSpace);
  return cut.replace(/[\s,.;:–—-]+$/, "") + "…";
}

export function productPricePaise(product) {
  const value = product && (product.pricePaise != null ? product.pricePaise : product.price);
  return Number.isFinite(Number(value)) ? Number(value) : null;
}

export function productImages(product) {
  if (!product) return [];
  const list = Array.isArray(product.images) && product.images.length ? product.images : [product.image];
  return list.filter(Boolean).map((src) => (String(src).startsWith("/") ? src : "/" + src));
}

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* ------------------------------------------------------------------ */
/* Per-route metadata (single source of truth for build + runtime)     */
/* ------------------------------------------------------------------ */

export const STATIC_ROUTE_META = {
  home: {
    path: "/",
    title: "RaceX Automotive Window Films | Royal Car Accessories Vijayawada",
    description:
      "Discover RaceX premium automotive window films at Royal Car Accessories, Vijayawada. Explore advanced nano-ceramic and carbon-infused glazing for heat control, UV protection and optical clarity.",
    keywords: "RaceX window films, automotive window films Vijayawada, Royal Car Accessories Vijayawada, nano ceramic film, carbon infused film",
    changeFreq: "weekly",
    priority: 1.0,
  },
  about: {
    path: "/about",
    schemaType: "AboutPage",
    title: "About Royal Car Accessories & RaceX Window Films | Vijayawada",
    description:
      "Meet Royal Car Accessories in Governorpet, Vijayawada — the studio behind RaceX automotive window films, premium car accessories, protection films and custom upgrades.",
    keywords: "Royal Car Accessories, RaceX automotive window films, about Royal Car Accessories Vijayawada, automotive glazing technology",
    changeFreq: "monthly",
    priority: 0.8,
  },
  services: {
    path: "/services",
    schemaType: "CollectionPage",
    title: "Automotive Services & Car Upgrades in Vijayawada | Royal Accessories",
    description:
      "Paint protection film, ceramic coating, alloy wheels, 4x4 builds, Thar modifications, car audio, detailing and interior upgrades at Royal Car Accessories, Vijayawada.",
    keywords: "car accessories Vijayawada, PPF, ceramic coating, alloy wheels, Thar mods, car audio Vijayawada",
    changeFreq: "monthly",
    priority: 0.8,
  },
  visit: {
    path: "/visit",
    schemaType: "ContactPage",
    title: "Visit Royal Car Accessories, Vijayawada | Contact & Directions",
    description:
      "Visit Royal Car Accessories beside New Andhra Hospital, Governorpet, Vijayawada. Call 63099 41111, message us on WhatsApp or send an enquiry to book a studio slot.",
    keywords: "Royal Car Accessories Vijayawada, car accessories Governorpet, book car studio Vijayawada, contact Royal Car Accessories",
    changeFreq: "monthly",
    priority: 0.8,
  },
  shop: {
    path: "/shop",
    schemaType: "CollectionPage",
    title: "Shop Car Accessories & RaceX Window Films | Royal Accessories",
    description:
      "Browse RaceX glass films, LED headlight bulbs, projectors, Android stereos and frames, speakers, seat covers and general accessories with studio fitting in Vijayawada.",
    keywords: "car accessories online Vijayawada, RaceX glass film price, LED headlight bulbs, Android stereo, car speakers, seat covers",
    changeFreq: "weekly",
    priority: 0.9,
  },
  "general-products": {
    path: "/general-products",
    schemaType: "CollectionPage",
    title: "General Car Accessories & Essentials | Royal Car Accessories",
    description:
      "Everyday car essentials — seat covers, neck pillows, floor mats, steering covers, sunshades, chrome kits and care products from Royal Car Accessories, Vijayawada.",
    keywords: "general car accessories, car mats, seat covers, steering cover, car chrome kit, Vijayawada",
    changeFreq: "weekly",
    priority: 0.7,
  },
  "seat-covers": {
    path: "/seat-covers",
    schemaType: "CollectionPage",
    title: "Custom Car Seat Covers in Vijayawada | Royal Car Accessories",
    description:
      "Model-specific custom car seat covers in Nappa leather, art leather and suede for Maruti Suzuki, Hyundai, Tata, Mahindra, Toyota, Kia, Honda, Skoda and Volkswagen cars.",
    keywords: "custom seat covers Vijayawada, car seat covers, Nappa leather seat covers, car interior upgrade Vijayawada",
    changeFreq: "weekly",
    priority: 0.8,
  },
};

export function productMeta(product) {
  const slug = product.slug || product.id;
  const name = String(product.name || "").replace(/\s+/g, " ").trim();
  const source = String(product.description || product.summary || "").trim();
  const rawBody = source || `${name} available at Royal Car Accessories, Vijayawada.`;
  // Lead with the product name so sibling SKUs with similar descriptions
  // (e.g. Android frames for different car models) keep unique meta text.
  const body = name && !rawBody.toLowerCase().includes(name.toLowerCase()) ? `${name} — ${rawBody}` : rawBody;
  const description = truncate(body, 158);
  const suffixFull = " | Royal Car Accessories Vijayawada";
  const suffixShort = " | Royal Car Accessories";
  let title = `${name}${suffixFull}`;
  if (title.length > 68) {
    // Keep the distinguishing fitment/model part of long SKU names up front.
    let core = name;
    const dashIdx = core.indexOf(" — ");
    if (dashIdx > 0) core = `${core.slice(dashIdx + 3)} — ${core.slice(0, dashIdx)}`;
    title = core.length + suffixShort.length <= 70 ? `${core}${suffixShort}` : truncate(core, 70);
  }
  return {
    path: `/product/${encodeURIComponent(slug)}`,
    title,
    description,
    image: productImages(product)[0] || BUSINESS.ogImagePath,
  };
}

export function seatCoverMakeMeta(make) {
  const models = (make.models || []).map((m) => m.modelName).filter(Boolean);
  const sample = models.slice(0, 4).join(", ");
  return {
    path: `/seat-covers/${encodeURIComponent(make.id)}`,
    title: `Custom ${make.name} Seat Covers in Vijayawada | Royal Car Accessories`,
    description: truncate(
      `Custom-fit ${make.name} seat covers in Nappa leather, art leather and suede for ${sample}${models.length > 4 ? " and more" : ""}. Fitted at Royal Car Accessories, Governorpet, Vijayawada.`,
      158,
    ),
    models,
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD builders                                                    */
/* ------------------------------------------------------------------ */

export function organizationGraph(siteUrl) {
  const url = absoluteUrl(siteUrl, "/");
  const orgId = url + "#organization";
  const siteId = url + "#website";
  const localId = url + "#localbusiness";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateName,
        url,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(siteUrl, BUSINESS.logoPath),
        },
        image: absoluteUrl(siteUrl, BUSINESS.ogImagePath),
        email: BUSINESS.email,
        telephone: BUSINESS.phoneTel,
        description: `${BUSINESS.name} (${BUSINESS.alternateName[1]}) is a premium automotive accessories studio in Vijayawada specialising in RaceX automotive window films and glazing technology.`,
        address: postalAddress(),
        brand: {
          "@type": "Brand",
          "@id": url + "#brand-racex",
          name: BUSINESS.brandName,
          slogan: BUSINESS.tagline,
        },
        sameAs: [BUSINESS.mapsUrl],
      },
      {
        "@type": "WebSite",
        "@id": siteId,
        name: BUSINESS.name,
        alternateName: "ROYAL ACCESSORIES",
        url,
        inLanguage: BUSINESS.language,
        publisher: { "@id": orgId },
      },
      {
        "@type": "AutoPartsStore",
        "@id": localId,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateName,
        description:
          "Royal Car Accessories is an automotive accessories studio and RaceX window film fitment centre in Governorpet, Vijayawada, offering glass films, car audio, lighting, interior upgrades and protection services.",
        url,
        image: absoluteUrl(siteUrl, BUSINESS.ogImagePath),
        logo: absoluteUrl(siteUrl, BUSINESS.logoPath),
        telephone: BUSINESS.phoneTel,
        email: BUSINESS.email,
        address: postalAddress(),
        areaServed: [
          { "@type": "City", name: "Vijayawada" },
          { "@type": "State", name: "Andhra Pradesh" },
          { "@type": "Country", name: "India" },
        ],
        parentOrganization: { "@id": orgId },
        brand: { "@id": url + "#brand-racex" },
        hasMap: BUSINESS.mapsUrl,
        currenciesAccepted: "INR",
      },
    ],
  };
}

export function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.locality,
    addressRegion: BUSINESS.region,
    postalCode: BUSINESS.postalCode,
    addressCountry: BUSINESS.country,
  };
}

export function breadcrumbList(siteUrl, items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(siteUrl, item.path),
    })),
  };
}

export function faqPage(faqs = FAQS) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.a,
      },
    })),
  };
}

export function webPageSchema(siteUrl, meta) {
  const url = absoluteUrl(siteUrl, meta.path);
  return {
    "@context": "https://schema.org",
    "@type": meta.schemaType || "WebPage",
    "@id": url + "#webpage",
    url,
    name: meta.title,
    description: meta.description,
    inLanguage: BUSINESS.language,
    isPartOf: { "@id": absoluteUrl(siteUrl, "/") + "#website" },
    about: { "@id": absoluteUrl(siteUrl, "/") + "#organization" },
  };
}

/**
 * ItemList of studio services (paint protection film, ceramic coating, alloy
 * wheels, 4x4 builds, interiors, accessories, Thar mods and more) taken from
 * the live storefront config. Returns null when no services are configured.
 */
export function servicesItemList(siteUrl, services, pagePath = "/services") {
  const list = (Array.isArray(services) ? services : []).filter((s) => s && s.name);
  if (!list.length) return null;
  const pageUrl = absoluteUrl(siteUrl, pagePath);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": pageUrl + "#services",
    name: `Automotive services at ${BUSINESS.name}, ${BUSINESS.city}`,
    itemListElement: list.map((service, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        name: service.name,
        ...(service.description ? { description: service.description } : {}),
        ...(service.category ? { serviceType: service.category } : {}),
        areaServed: { "@type": "City", name: BUSINESS.city },
        provider: { "@id": absoluteUrl(siteUrl, "/") + "#organization" },
      },
    })),
  };
}

export function productSchema(siteUrl, product) {
  const meta = productMeta(product);
  const url = absoluteUrl(siteUrl, meta.path);
  const pricePaise = productPricePaise(product);
  const inStock = Number(product.stock) > 0;
  const images = productImages(product).map((src) => absoluteUrl(siteUrl, src));
  const specs = Array.isArray(product.specs) ? product.specs : [];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: String(product.description || product.summary || product.name),
    sku: product.id || product.slug,
    category: product.category,
    url,
    image: images.length ? images : [absoluteUrl(siteUrl, BUSINESS.ogImagePath)],
    brand: {
      "@type": "Brand",
      name: product.brand || BUSINESS.brandName,
    },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: BUSINESS.currency,
      availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": absoluteUrl(siteUrl, "/") + "#organization" },
      ...(pricePaise != null ? { price: (pricePaise / 100).toFixed(2) } : {}),
    },
  };
  if (specs.length) {
    schema.additionalProperty = specs.map((spec) => {
      const text = String(spec);
      const idx = text.indexOf(":");
      return {
        "@type": "PropertyValue",
        name: idx > 0 ? text.slice(0, idx).trim() : "Specification",
        value: idx > 0 ? text.slice(idx + 1).trim() : text,
      };
    });
  }
  return schema;
}

/** Routes that must never be indexed, prerendered or sitemapped. */
export const PRIVATE_ROUTE_PREFIXES = [
  "cart",
  "checkout",
  "login",
  "register",
  "account",
  "admin",
  "order",
  "booking",
];

export function isPrivateRoute(pathname) {
  const first = String(pathname || "/")
    .replace(/^\/+/, "")
    .split("/")[0]
    .split("?")[0];
  return PRIVATE_ROUTE_PREFIXES.includes(first);
}

export function noindexMeta(pathname) {
  const p = String(pathname || "/").split("?")[0] || "/";
  return {
    path: p,
    title: "Page Not Indexed | Royal Car Accessories Vijayawada",
    description: "This page is part of the Royal Car Accessories storefront and is not intended for search indexing.",
  };
}
