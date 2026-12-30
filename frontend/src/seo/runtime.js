/**
 * Client-side SEO runtime.
 *
 * Prerendered HTML already carries the correct metadata for the initial path
 * (see /seo/site.mjs). This module keeps <head> accurate while the SPA
 * navigates between routes, listening for the `racex:route-rendered` event
 * emitted by public/app/main.js.
 */
import {
  BUSINESS,
  STATIC_ROUTE_META,
  absoluteUrl,
  breadcrumbList,
  faqPage,
  isPrivateRoute,
  normalizeSiteUrl,
  productMeta,
  productSchema,
  seatCoverMakeMeta,
  servicesItemList,
  slugify,
  truncate,
  webPageSchema,
} from "../../seo/shared.mjs";

const ROUTE_JSONLD_SELECTOR = 'script[type="application/ld+json"][data-seo-jsonld="route"]';

/* ------------------------------------------------------------------ */
/* <head> mutation helpers                                             */
/* ------------------------------------------------------------------ */

function getSiteUrl() {
  const link = document.querySelector('link[rel="canonical"]');
  const raw = link && (link.getAttribute("href") || link.href);
  if (raw) {
    try {
      const url = new URL(raw, window.location.origin);
      if (/^https?:$/.test(url.protocol)) return normalizeSiteUrl(url.origin);
    } catch {
      /* ignore malformed canonical */
    }
  }
  return normalizeSiteUrl(window.location.origin);
}

function upsertMeta(attr, key, content) {
  if (content == null || content === "") return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", String(content));
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJsonLd(list) {
  document.head.querySelectorAll(ROUTE_JSONLD_SELECTOR).forEach((node) => node.remove());
  (list || []).forEach((obj) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-jsonld", "route");
    script.setAttribute("data-seo-runtime", "1");
    script.textContent = JSON.stringify(obj).replace(/</g, "\\u003c");
    document.head.appendChild(script);
  });
}

function applyHead(meta) {
  const site = getSiteUrl();
  const canonical = absoluteUrl(site, meta.canonicalPath || meta.path || "/");
  const image = absoluteUrl(site, meta.image || BUSINESS.ogImagePath);
  const robots = meta.robots || "index,follow,max-image-preview:large,max-snippet:-1";

  document.title = meta.title;
  upsertMeta("name", "description", meta.description);
  upsertMeta("name", "robots", robots);
  setCanonical(canonical);

  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.description);
  upsertMeta("property", "og:url", canonical);
  upsertMeta("property", "og:type", meta.ogType || "website");
  upsertMeta("property", "og:image", image);
  upsertMeta("name", "twitter:title", meta.title);
  upsertMeta("name", "twitter:description", meta.description);
  upsertMeta("name", "twitter:image", image);

  setJsonLd(meta.jsonLd);
}

/* ------------------------------------------------------------------ */
/* Route → metadata                                                    */
/* ------------------------------------------------------------------ */

function safeDecode(segment) {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function getConfig() {
  return (typeof window !== "undefined" && window.RACEX_CONFIG) || {};
}

function findProduct(slug) {
  if (!slug) return null;
  try {
    if (window.RACEX_STORE && typeof window.RACEX_STORE.getProduct === "function") {
      const found = window.RACEX_STORE.getProduct(slug);
      if (found) return found;
    }
  } catch {
    /* store not ready */
  }
  const list = Array.isArray(window.RACEX_PRODUCTS) ? window.RACEX_PRODUCTS : [];
  return list.find((p) => p && (p.slug === slug || p.id === slug)) || null;
}

function staticMeta(key, pathOverride) {
  const base = STATIC_ROUTE_META[key];
  return {
    ...base,
    path: pathOverride || base.path,
    canonicalPath: pathOverride || base.path,
    image: BUSINESS.ogImagePath,
    ogType: "website",
    robots: "index,follow,max-image-preview:large,max-snippet:-1",
  };
}

function buildStaticJsonLd(site, meta, key) {
  if (key === "home") return [faqPage()];
  const crumbs = {
    about: [{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }],
    services: [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }],
    visit: [{ name: "Home", path: "/" }, { name: "Visit Us", path: "/visit" }],
    shop: [{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }],
    "general-products": [{ name: "Home", path: "/" }, { name: "General Products", path: "/general-products" }],
    "seat-covers": [{ name: "Home", path: "/" }, { name: "Seat Covers", path: "/seat-covers" }],
  };
  const list = [webPageSchema(site, meta)];
  if (key === "services") {
    const itemList = servicesItemList(site, getConfig().services, meta.path);
    if (itemList) list.push(itemList);
  }
  if (crumbs[key]) list.push(breadcrumbList(site, crumbs[key]));
  return list;
}

function resolveRoute(pathname, detail) {
  const site = getSiteUrl();
  const clean = String(pathname || "/").split("?")[0].split("#")[0] || "/";
  const segments = clean.split("/").filter(Boolean).map(safeDecode);

  if (isPrivateRoute(clean)) {
    return {
      path: clean,
      canonicalPath: clean,
      title: "Account & Booking Pages | Royal Car Accessories Vijayawada",
      description: "Private storefront pages of Royal Car Accessories, Vijayawada.",
      image: BUSINESS.ogImagePath,
      ogType: "website",
      robots: "noindex,nofollow",
      jsonLd: [],
    };
  }

  // Home + home-section aliases (one segment)
  const aliasMap = {
    "interior-seat-covers": { key: "seat-covers", canonicalPath: "/seat-covers" },
  };

  if (segments.length === 0) {
    const meta = staticMeta("home");
    return { ...meta, jsonLd: buildStaticJsonLd(site, meta, "home") };
  }

  if (segments.length === 1 && STATIC_ROUTE_META[segments[0]]) {
    const key = segments[0];
    const meta = staticMeta(key);
    return { ...meta, jsonLd: buildStaticJsonLd(site, meta, key) };
  }

  if (segments.length === 1 && aliasMap[segments[0]]) {
    const alias = aliasMap[segments[0]];
    const meta = { ...staticMeta(alias.key), path: clean, canonicalPath: alias.canonicalPath };
    return { ...meta, jsonLd: buildStaticJsonLd(site, meta, alias.key) };
  }

  // Product detail: /product/<slug>
  if (segments[0] === "product" && segments[1]) {
    const slug = segments[1];
    const product = (detail && detail.product) || findProduct(slug);
    if (product) {
      const pMeta = productMeta(product);
      const meta = {
        path: pMeta.path,
        canonicalPath: pMeta.path,
        title: pMeta.title,
        description: pMeta.description,
        image: pMeta.image,
        ogType: "product",
        robots: "index,follow,max-image-preview:large,max-snippet:-1",
      };
      return {
        ...meta,
        jsonLd: [
          webPageSchema(site, meta),
          breadcrumbList(site, [
            { name: "Home", path: "/" },
            { name: "Shop", path: "/shop" },
            { name: product.name, path: pMeta.path },
          ]),
          productSchema(site, product),
        ],
      };
    }
    return {
      path: clean,
      canonicalPath: clean,
      title: "Product | Royal Car Accessories Vijayawada",
      description: "Explore genuine car accessories and RaceX automotive window films at Royal Car Accessories, Vijayawada.",
      image: BUSINESS.ogImagePath,
      ogType: "product",
      robots: "index,follow",
      jsonLd: [webPageSchema(site, { path: clean, title: "Product | Royal Car Accessories Vijayawada", description: "Royal Car Accessories product page." })],
    };
  }

  // Seat-cover brand + model pages: /seat-covers/<make>[/<model>]
  if (segments[0] === "seat-covers" && segments[1]) {
    const cfg = getConfig();
    const makes = (cfg.navigation && cfg.navigation.seatCoverMakes) || [];
    const make = makes.find((m) => m && (m.id === segments[1] || slugify(m.name) === segments[1]));
    if (make) {
      const makeMeta = seatCoverMakeMeta(make);
      if (segments[2]) {
        const models = make.models || [];
        const model = models.find((m) => m && (slugify(m.modelName) === segments[2] || m.id === segments[2]));
        const modelName = model ? model.modelName : segments[2].replace(/-/g, " ");
        const modelPath = `${makeMeta.path}/${segments[2]}`;
        const title = `Custom ${make.name} ${modelName} Seat Covers in Vijayawada | Royal Car Accessories`;
        const description = truncate(
          `Custom-fit ${make.name} ${modelName} seat covers in Nappa leather, art leather and suede. Stitched to your original seat frames and fitted at Royal Car Accessories, Governorpet, Vijayawada.`,
          158,
        );
        const meta = {
          path: modelPath,
          canonicalPath: modelPath,
          title,
          description,
          image: BUSINESS.ogImagePath,
          ogType: "website",
          robots: "index,follow,max-image-preview:large",
        };
        return {
          ...meta,
          jsonLd: [
            webPageSchema(site, meta),
            breadcrumbList(site, [
              { name: "Home", path: "/" },
              { name: "Seat Covers", path: "/seat-covers" },
              { name: `${make.name} Seat Covers`, path: makeMeta.path },
              { name: `${make.name} ${modelName} Seat Covers`, path: modelPath },
            ]),
          ],
        };
      }
      const meta = {
        path: makeMeta.path,
        canonicalPath: makeMeta.path,
        title: makeMeta.title,
        description: makeMeta.description,
        image: BUSINESS.ogImagePath,
        ogType: "website",
        robots: "index,follow,max-image-preview:large",
      };
      return {
        ...meta,
        jsonLd: [
          webPageSchema(site, meta),
          breadcrumbList(site, [
            { name: "Home", path: "/" },
            { name: "Seat Covers", path: "/seat-covers" },
            { name: `${make.name} Seat Covers`, path: makeMeta.path },
          ]),
        ],
      };
    }
  }

  // Fallback: home metadata, canonical to the actual path so we never
  // declare the wrong page as canonical.
  const fallbackTitle = "Royal Car Accessories & RaceX Window Films | Vijayawada";
  const fallbackDesc =
    "Royal Car Accessories in Governorpet, Vijayawada — RaceX automotive window films, car accessories, protection films and studio upgrades.";
  const meta = {
    path: clean,
    canonicalPath: clean,
    title: fallbackTitle,
    description: fallbackDesc,
    image: BUSINESS.ogImagePath,
    ogType: "website",
    robots: "index,follow",
  };
  return { ...meta, jsonLd: [webPageSchema(site, { path: clean, title: fallbackTitle, description: fallbackDesc })] };
}

function handleRouteRendered(event) {
  const detail = (event && event.detail) || {};
  const pathname =
    detail.path ||
    (typeof window !== "undefined" ? window.location.pathname + window.location.search : "/");
  const clean = String(pathname || "/").split("?")[0] || "/";
  try {
    applyHead(resolveRoute(clean, detail));
    document.documentElement.setAttribute("data-seo-route", clean);
  } catch (err) {
    console.warn("[seo] route metadata update failed", err);
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("racex:route-rendered", handleRouteRendered);
}
