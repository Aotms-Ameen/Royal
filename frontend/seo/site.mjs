/**
 * Build-time SEO artifact generator (Node-only).
 *
 * Reads the live storefront configuration (public/app/config.js) and the
 * verified catalogue (public/app/products.js), then produces:
 *   - static HTML pages for every indexable path (head metadata + JSON-LD +
 *     crawlable <noscript> content)
 *   - sitemap.xml, robots.txt, llms.txt, 404.html
 *
 * It never invents product data: every product page is derived from the
 * catalogue seed already published by the storefront.
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import {
  BUSINESS,
  FAQS,
  STATIC_ROUTE_META,
  absoluteUrl,
  breadcrumbList,
  faqPage,
  normalizeSiteUrl,
  productImages,
  productMeta,
  productPricePaise,
  productSchema,
  seatCoverMakeMeta,
  servicesItemList,
  truncate,
  webPageSchema,
} from "./shared.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const FRONTEND_ROOT = path.resolve(__dirname, "..");

function loadWindowScript(relativePath) {
  const filePath = path.join(FRONTEND_ROOT, relativePath);
  const code = fs.readFileSync(filePath, "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: relativePath, timeout: 5000 });
  return sandbox.window;
}

export function loadStorefrontConfig() {
  const win = loadWindowScript("public/app/config.js");
  return win.RACEX_CONFIG || {};
}

export function loadCatalogue() {
  const win = loadWindowScript("public/app/products.js");
  const list = win.RACEX_CATALOGUE_SEED;
  return Array.isArray(list) ? list : [];
}

function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escAttr(value) {
  return esc(value).replace(/\n/g, " ");
}

function formatINR(paise) {
  if (paise == null) return "";
  return "₹" + Number(paise / 100).toLocaleString("en-IN", { maximumFractionDigits: 0 });
}

function isGeneralProduct(product) {
  const cat = String(product.category || "").toLowerCase();
  return cat === "general products" || String(product.id || "").startsWith("racex-general-");
}

function isGlassFilm(product) {
  return /glass film|window film|rxc|rxg|rxp|tint/i.test(`${product.name || ""} ${product.category || ""}`);
}

const REGULATORY_NOTE = `Indian vehicle glazing is regulated under the Central Motor Vehicles Rules and applicable standards, which specify permitted visible light transmission and other conditions. UV rejection or infrared rejection on its own does not make an installation road-legal. Royal Car Accessories confirms permitted film options for your vehicle before fitting; this information is technical and not legal advice.`;

function productLinkHtml(product) {
  return `<li><a href="/product/${escAttr(encodeURIComponent(product.slug || product.id))}">${esc(product.name)}</a> — ${esc(
    formatINR(productPricePaise(product)),
  )}${isGlassFilm(product) ? " · RaceX window film" : ""}</li>`;
}

function contactBlockHtml() {
  return `<section>
<h2>Contact Royal Car Accessories</h2>
<p><strong>${esc(BUSINESS.name)}</strong> (${esc(BUSINESS.alternateName[1])}) — ${esc(BUSINESS.specialty)}.</p>
<p>Address: ${esc(BUSINESS.fullAddress)}</p>
<p>Phone: <a href="tel:${escAttr(BUSINESS.phoneTel)}">${esc(BUSINESS.phoneDisplay)}</a></p>
<p>Email: <a href="mailto:${escAttr(BUSINESS.email)}">${esc(BUSINESS.email)}</a></p>
<p><a href="${escAttr(BUSINESS.mapsUrl)}">View Royal Car Accessories on Google Maps</a></p>
</section>`;
}

function faqHtml() {
  return `<section id="section-faq">
<h2>Frequently Asked Questions About Automotive Window Films</h2>
${FAQS.map((entry) => `<h3>${esc(entry.q)}</h3><p>${esc(entry.a)}</p>`).join("\n")}
</section>`;
}

/* ------------------------------------------------------------------ */
/* Static <noscript> content per route                                 */
/* ------------------------------------------------------------------ */

function homeStaticHtml(ctx) {
  const { catalogue, config } = ctx;
  const featured = catalogue.filter((p) => p.featured).slice(0, 8);
  const glassFilms = catalogue.filter(isGlassFilm).slice(0, 6);
  const services = (config.services || []).filter((s) => s.featured).slice(0, 8);
  return `
<section>
<h1>RaceX Automotive Window Films and Car Accessories in Vijayawada</h1>
<p>${esc(BUSINESS.name)} is a premium automotive accessories studio in ${esc(BUSINESS.locality)}, Vijayawada, and the home of RaceX automotive window films. ${esc(BUSINESS.tagline)} RaceX films combine solar heat management, ultraviolet protection, infrared rejection and optical clarity for a cooler, clearer cabin.</p>
<nav aria-label="Key pages">
<ul>
<li><a href="/about">About Royal Car Accessories and RaceX</a></li>
<li><a href="/services">Studio services and technology</a></li>
<li><a href="/shop">Shop car accessories and window films</a></li>
<li><a href="/seat-covers">Custom car seat covers</a></li>
<li><a href="/general-products">General car accessories</a></li>
<li><a href="/visit">Visit or contact the studio</a></li>
</ul>
</nav>
</section>
<section>
<h2>RaceX Glass Films</h2>
<p>RaceX automotive window films are engineered for solar heat control with optical clarity. Available options include RXC nano-ceramic films (5-year stated warranty) and RXG carbon-infused films (3-year stated warranty), stated to block up to 99% UV and reject up to 89% infrared rays.</p>
<ul>${glassFilms.map(productLinkHtml).join("")}</ul>
<p>${esc(REGULATORY_NOTE)}</p>
</section>
<section>
<h2>Featured Car Accessories</h2>
<ul>${featured.map(productLinkHtml).join("")}</ul>
</section>
<section>
<h2>Studio Services</h2>
<ul>${services.map((s) => `<li><strong>${esc(s.name)}</strong> (${esc(s.category)}) — ${esc(s.description)} ${esc(s.startingFrom || "")}</li>`).join("")}</ul>
</section>
<section>
<h2>Browse by Category</h2>
<ul>${(config.navigation && config.navigation.productCategories || [])
    .map((c) => `<li><a href="/shop?cat=${escAttr(encodeURIComponent(c.category))}">${esc(c.label)}</a> — ${esc(c.collectionDesc)}</li>`)
    .join("")}</ul>
</section>
${faqHtml()}
${contactBlockHtml()}`;
}

function aboutStaticHtml() {
  return `
<section>
<h1>About Royal Car Accessories and RaceX Window Films</h1>
<p>Royal Car Accessories is an automotive accessories studio and RaceX window film fitment centre located in Governorpet, Vijayawada, Andhra Pradesh. The studio serves car owners across Vijayawada and the wider region with premium automotive window films, protection films, interior upgrades, lighting, audio and custom builds.</p>
</section>
<section>
<h2>What is RaceX?</h2>
<p>RaceX is the automotive window film brand of Royal Car Accessories. RaceX offers advanced automotive window film solutions engineered to combine solar heat management, ultraviolet protection, infrared rejection and exceptional optical clarity. The brand focuses on premium driving comfort, advanced film materials, refined visibility and modern automotive glazing technology under the positioning “${esc(BUSINESS.tagline)}”.</p>
</section>
<section>
<h2>RaceX Product Categories</h2>
<ul>
<li><strong>RXC — Nano-ceramic Window Films:</strong> premium nano-ceramic films with a 5-year stated warranty, stated to reject up to 89% of infrared rays and block up to 99% of UV rays.</li>
<li><strong>RXG — Carbon-infused Window Films:</strong> carbon-infused films with a 3-year stated warranty for value-focused heat and glare control, also stated to block up to 99% of UV rays.</li>
</ul>
<p>Both RaceX lines are non-metallic and designed not to interfere with GPS, mobile or Wi-Fi connectivity.</p>
<nav aria-label="RaceX pages"><ul>
<li><a href="/shop?cat=Car%20Glass%20Films">Shop RaceX glass films</a></li>
<li><a href="/services">Explore studio services and technology</a></li>
<li><a href="/visit">Book a studio visit in Vijayawada</a></li>
</ul></nav>
<p>${esc(REGULATORY_NOTE)}</p>
</section>
${contactBlockHtml()}`;
}

function servicesStaticHtml(ctx) {
  const services = ctx.config.services || [];
  return `
<section>
<h1>Automotive Services and Car Upgrades in Vijayawada</h1>
<p>Royal Car Accessories provides paint-to-performance automotive services at its Governorpet, Vijayawada studio. Every job is planned around your vehicle, usage and budget.</p>
<h2>Studio Services</h2>
<ul>${services
    .map(
      (s) =>
        `<li><strong>${esc(s.name)}</strong> — ${esc(s.description)} ${esc(s.startingFrom || "")}${s.suits ? ` (${esc(s.suits)})` : ""}</li>`,
    )
    .join("")}</ul>
</section>
<section>
<h2>Automotive Glazing and Solar Control Technology</h2>
<p>RaceX automotive solar control films are engineered for infrared rejection, UV protection and optical clarity. Nano-ceramic (RXC) and carbon-infused (RXG) constructions are non-metallic, helping preserve GPS and mobile reception while reducing cabin heat and glare.</p>
<ul>
<li><a href="/product/${escAttr("racex-rxc-performance-glass-film-5yr")}">RaceX RXC Performance Glass Film (5-Year)</a></li>
<li><a href="/product/${escAttr("racex-rxg-performance-glass-film-3yr")}">RaceX RXG Performance Glass Film (3-Year)</a></li>
</ul>
<p>${esc(REGULATORY_NOTE)}</p>
</section>
<nav aria-label="Related pages"><ul>
<li><a href="/shop">Shop car accessories</a></li>
<li><a href="/visit">Book an appointment</a></li>
</ul></nav>
${contactBlockHtml()}`;
}

function visitStaticHtml() {
  return `
<section>
<h1>Visit Royal Car Accessories in Governorpet, Vijayawada</h1>
<p>Royal Car Accessories is located beside New Andhra Hospital and 5th Number Bus Stop in Governorpet, Vijayawada. Bring your vehicle to inspect RaceX window film swatches, seat cover materials and accessory fitment options.</p>
<h2>Studio Address</h2>
<p>${esc(BUSINESS.fullAddress)}</p>
<h2>Call, WhatsApp or Email</h2>
<ul>
<li>Phone: <a href="tel:${escAttr(BUSINESS.phoneTel)}">${esc(BUSINESS.phoneDisplay)}</a></li>
<li>Email: <a href="mailto:${escAttr(BUSINESS.email)}">${esc(BUSINESS.email)}</a></li>
<li><a href="${escAttr(BUSINESS.mapsUrl)}">Get directions on Google Maps</a></li>
</ul>
<p>Business hours are confirmed when you call and book a fitting slot. For online browsing, visit the <a href="/shop">shop</a> or send an enquiry through the <a href="/#enquiry-form">enquiry form</a>.</p>
</section>
${contactBlockHtml()}`;
}

function shopStaticHtml(ctx) {
  const { catalogue } = ctx;
  const groups = new Map();
  for (const product of catalogue) {
    const key = product.category || "Accessories";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(product);
  }
  const order = ["Car Glass Films", "LED Headlight Bulbs", "LED Projectors", "Android Systems", "Car Speakers", "Horns", "Headrests & Cushions", "Android Frames", "General Products"];
  const keys = [...groups.keys()].sort((a, b) => {
    const ai = order.indexOf(a);
    const bi = order.indexOf(b);
    return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  });
  return `
<section>
<h1>Shop Car Accessories and RaceX Window Films</h1>
<p>Browse the Royal Car Accessories catalogue with studio fitting in Vijayawada. Every product below is published with its listed catalogue price in Indian Rupees.</p>
</section>
<section>
<h2>RaceX Window Films in Vijayawada</h2>
<p>RaceX window films are non-metallic automotive solar-control films for heat management, UV protection and optical clarity. Choose RXC nano-ceramic (5-year stated warranty) or RXG carbon-infused (3-year stated warranty).</p>
<ul>${(groups.get("Car Glass Films") || []).map(productLinkHtml).join("")}</ul>
<p>${esc(REGULATORY_NOTE)}</p>
</section>
${keys
    .map(
      (key) => `<section>
<h2>${esc(key)} (${groups.get(key).length})</h2>
<ul>${groups.get(key).map(productLinkHtml).join("")}</ul>
</section>`,
    )
    .join("\n")}
${contactBlockHtml()}`;
}

function generalProductsStaticHtml(ctx) {
  const list = ctx.catalogue.filter(isGeneralProduct);
  return `
<section>
<h1>General Car Accessories and Essentials</h1>
<p>Everyday essentials for your car — interior protection, comfort cushions, exterior trim and care products, available from Royal Car Accessories in Governorpet, Vijayawada.</p>
<ul>${list
    .map(
      (p) =>
        `<li><a href="/product/${escAttr(encodeURIComponent(p.slug || p.id))}">${esc(p.name)}</a> — ${esc(
          formatINR(productPricePaise(p)),
        )}. ${esc(truncate(p.summary || p.description || "", 140))}</li>`,
    )
    .join("")}</ul>
</section>
${contactBlockHtml()}`;
}

function seatCoversStaticHtml(ctx) {
  const cfg = ctx.config;
  const options = (cfg.navigation && cfg.navigation.seatCoverOptions) || [];
  const makes = (cfg.navigation && cfg.navigation.seatCoverMakes) || [];
  return `
<section>
<h1>Custom Car Seat Covers in Vijayawada</h1>
<p>Royal Car Accessories stitches model-specific seat covers for popular cars, SUVs and MPVs. Choose from perforated Nappa leather, soft-touch art leather and suede inserts, fitted cleanly to your seat frames at our Governorpet studio.</p>
<h2>Seat Cover Styles</h2>
<ul>${options.map((o) => `<li><strong>${esc(o.name)}</strong> — ${esc(o.material)} in ${esc(o.color)}</li>`).join("")}</ul>
</section>
<section>
<h2>Browse Seat Covers by Car Brand</h2>
<ul>${makes
    .map((make) => {
      const meta = seatCoverMakeMeta(make);
      return `<li><a href="${escAttr(meta.path)}">${esc(make.name)} seat covers</a> — ${esc(meta.models.join(", "))}</li>`;
    })
    .join("")}</ul>
</section>
${contactBlockHtml()}`;
}

function seatCoverMakeStaticHtml(ctx, make) {
  const options = (ctx.config.navigation && ctx.config.navigation.seatCoverOptions) || [];
  const meta = seatCoverMakeMeta(make);
  return `
<section>
<h1>Custom ${esc(make.name)} Seat Covers in Vijayawada</h1>
<p>Royal Car Accessories makes custom-fit seat covers for ${esc(make.name)} models, tailored to the original seat frames and finished in your chosen material and colour. Visit the Governorpet studio to inspect swatches and confirm fitment for your model year.</p>
<h2>Compatible ${esc(make.name)} Models</h2>
<ul>${meta.models.map((m) => `<li>${esc(make.name)} ${esc(m)}</li>`).join("")}</ul>
<h2>Available Seat Cover Styles</h2>
<ul>${options.map((o) => `<li><strong>${esc(o.name)}</strong> — ${esc(o.material)} in ${esc(o.color)}</li>`).join("")}</ul>
<p>Ready-stocked SKUs are listed in the <a href="/shop">online shop</a>; models without a listed SKU are available on studio enquiry.</p>
</section>
<nav aria-label="Seat cover brands"><ul>
${(ctx.config.navigation && ctx.config.navigation.seatCoverMakes || [])
  .map((m) => {
    const mm = seatCoverMakeMeta(m);
    return `<li><a href="${escAttr(mm.path)}">${esc(m.name)} seat covers</a></li>`;
  })
  .join("")}
</ul></nav>
${contactBlockHtml()}`;
}

function productStaticHtml(ctx, product) {
  const price = productPricePaise(product);
  const inStock = Number(product.stock) > 0;
  const specs = Array.isArray(product.specs) ? product.specs : [];
  const variants = Array.isArray(product.variants) ? product.variants : [];
  const img = productImages(product)[0] || BUSINESS.ogImagePath;
  const related = ctx.catalogue
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 6);
  return `
<nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/shop">Shop</a> / <span>${esc(product.name)}</span></nav>
<section>
<h1>${esc(product.name)}</h1>
<p>${esc(product.category || "")}${product.brand ? ` · ${esc(product.brand)}` : ""}</p>
<img src="${escAttr(img)}" alt="${escAttr(product.name)}" width="800" height="800" loading="eager" />
<p><strong>Price:</strong> ${esc(formatINR(price))} (including 18% GST) · <strong>Availability:</strong> ${
    inStock ? `In stock (${esc(String(product.stock))} available)` : "Out of stock — enquire at the studio"
  }</p>
<p>${esc(product.description || product.summary || "")}</p>
${product.summary ? `<p>${esc(product.summary)}</p>` : ""}
${specs.length ? `<h2>Specifications</h2><ul>${specs.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
${variants.length ? `<h2>Available Options</h2><ul>${variants.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>` : ""}
${product.compatibility ? `<h2>Vehicle Compatibility</h2><p>${esc(product.compatibility)}</p>` : ""}
${isGlassFilm(product) ? `<h2>Regulatory Compliance Note</h2><p>${esc(REGULATORY_NOTE)}</p>` : ""}
</section>
<section>
<h2>Ordering and Studio Fitting</h2>
<p>Order online from <a href="/shop">Royal Car Accessories</a> or visit the <a href="/visit">Governorpet studio</a> for fitting and inspection. Call <a href="tel:${escAttr(
    BUSINESS.phoneTel,
  )}">${esc(BUSINESS.phoneDisplay)}</a> for fitment confirmation on your vehicle.</p>
</section>
${related.length ? `<section><h2>Related Products</h2><ul>${related.map(productLinkHtml).join("")}</ul></section>` : ""}
${contactBlockHtml()}`;
}

/* ------------------------------------------------------------------ */
/* Route assembly                                                      */
/* ------------------------------------------------------------------ */

export function buildSeoRoutes({ config, catalogue, siteUrl }) {
  const site = normalizeSiteUrl(siteUrl);
  const ctx = { config, catalogue, siteUrl: site };
  const routes = [];

  const staticKeys = ["home", "about", "services", "visit", "shop", "general-products", "seat-covers"];
  const staticHtml = {
    home: () => homeStaticHtml(ctx),
    about: () => aboutStaticHtml(ctx),
    services: () => servicesStaticHtml(ctx),
    visit: () => visitStaticHtml(ctx),
    shop: () => shopStaticHtml(ctx),
    "general-products": () => generalProductsStaticHtml(ctx),
    "seat-covers": () => seatCoversStaticHtml(ctx),
  };
  const staticBreadcrumbs = {
    about: [{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }],
    services: [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }],
    visit: [{ name: "Home", path: "/" }, { name: "Visit Us", path: "/visit" }],
    shop: [{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }],
    "general-products": [{ name: "Home", path: "/" }, { name: "General Products", path: "/general-products" }],
    "seat-covers": [{ name: "Home", path: "/" }, { name: "Seat Covers", path: "/seat-covers" }],
  };

  for (const key of staticKeys) {
    const base = STATIC_ROUTE_META[key];
    const jsonLd = [];
    if (key === "home") {
      jsonLd.push(faqPage());
    } else {
      jsonLd.push(webPageSchema(site, base));
      if (key === "services") {
        const itemList = servicesItemList(site, config.services, base.path);
        if (itemList) jsonLd.push(itemList);
      }
      if (staticBreadcrumbs[key]) jsonLd.push(breadcrumbList(site, staticBreadcrumbs[key]));
    }
    routes.push({
      key,
      path: base.path,
      meta: {
        title: base.title,
        description: base.description,
        image: BUSINESS.ogImagePath,
        ogType: "website",
        robots: "index,follow,max-image-preview:large,max-snippet:-1",
      },
      priority: base.priority,
      changeFreq: base.changeFreq,
      jsonLd,
      noscriptHtml: staticHtml[key](),
    });
  }

  // Seat-cover brand pages
  const makes = (config.navigation && config.navigation.seatCoverMakes) || [];
  for (const make of makes) {
    const meta = seatCoverMakeMeta(make);
    routes.push({
      key: "seat-cover-make",
      path: meta.path,
      meta: {
        title: meta.title,
        description: meta.description,
        image: BUSINESS.ogImagePath,
        ogType: "website",
        robots: "index,follow,max-image-preview:large",
      },
      priority: 0.6,
      changeFreq: "monthly",
      jsonLd: [
        webPageSchema(site, { path: meta.path, title: meta.title, description: meta.description }),
        breadcrumbList(site, [
          { name: "Home", path: "/" },
          { name: "Seat Covers", path: "/seat-covers" },
          { name: `${make.name} Seat Covers`, path: meta.path },
        ]),
      ],
      noscriptHtml: seatCoverMakeStaticHtml(ctx, make),
    });
  }

  // Product pages from verified catalogue
  for (const product of catalogue) {
    if (!product || !product.slug) continue;
    const meta = productMeta(product);
    routes.push({
      key: "product",
      path: meta.path,
      meta: {
        title: meta.title,
        description: meta.description,
        image: meta.image,
        ogType: "product",
        robots: "index,follow,max-image-preview:large,max-snippet:-1",
      },
      priority: 0.6,
      changeFreq: "weekly",
      jsonLd: [
        webPageSchema(site, { path: meta.path, title: meta.title, description: meta.description }),
        breadcrumbList(site, [
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: product.name, path: meta.path },
        ]),
        productSchema(site, product),
      ],
      noscriptHtml: productStaticHtml(ctx, product),
    });
  }

  return routes;
}

/* ------------------------------------------------------------------ */
/* HTML transformation                                                 */
/* ------------------------------------------------------------------ */

function jsonLdScripts(jsonLdList) {
  return jsonLdList
    .map(
      (obj) =>
        `<script type="application/ld+json" data-seo-jsonld="route">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`,
    )
    .join("\n    ");
}

function replaceTag(html, regex, replacement) {
  return html.replace(regex, replacement);
}

export function renderRouteHtml(templateHtml, route, siteUrl) {
  const site = normalizeSiteUrl(siteUrl);
  const canonical = absoluteUrl(site, route.meta.canonicalPath || route.path);
  const image = absoluteUrl(site, route.meta.image || BUSINESS.ogImagePath);
  const title = esc(route.meta.title);
  const description = esc(route.meta.description);
  const robots = esc(route.meta.robots || "index,follow");

  let html = templateHtml.replace(/%SITE_URL%/g, site);

  html = replaceTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  html = replaceTag(
    html,
    /<meta\s+name="description"[\s\S]*?>/i,
    `<meta name="description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="robots"[\s\S]*?>/i,
    `<meta name="robots" content="${robots}" />`,
  );
  html = replaceTag(
    html,
    /<link\s+rel="canonical"[\s\S]*?>/i,
    `<link rel="canonical" href="${escAttr(canonical)}" />`,
  );
  html = replaceTag(html, /<meta\s+property="og:title"[\s\S]*?>/i, `<meta property="og:title" content="${title}" />`);
  html = replaceTag(
    html,
    /<meta\s+property="og:description"[\s\S]*?>/i,
    `<meta property="og:description" content="${description}" />`,
  );
  html = replaceTag(html, /<meta\s+property="og:url"[\s\S]*?>/i, `<meta property="og:url" content="${escAttr(canonical)}" />`);
  html = replaceTag(
    html,
    /<meta\s+property="og:type"[\s\S]*?>/i,
    `<meta property="og:type" content="${escAttr(route.meta.ogType || "website")}" />`,
  );
  html = replaceTag(html, /<meta\s+property="og:image"[\s\S]*?>/i, `<meta property="og:image" content="${escAttr(image)}" />`);
  html = replaceTag(
    html,
    /<meta\s+name="twitter:title"[\s\S]*?>/i,
    `<meta name="twitter:title" content="${title}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?>/i,
    `<meta name="twitter:description" content="${description}" />`,
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image"[\s\S]*?>/i,
    `<meta name="twitter:image" content="${escAttr(image)}" />`,
  );

  // Route-level JSON-LD block (single managed block)
  html = html.replace(/\s*<!-- seo-route-jsonld -->[\s\S]*?<!-- \/seo-route-jsonld -->/i, "");
  if (route.jsonLd && route.jsonLd.length) {
    const block = `\n    <!-- seo-route-jsonld -->\n    ${jsonLdScripts(route.jsonLd)}\n    <!-- /seo-route-jsonld -->`;
    html = html.replace(/<\/head>/i, `${block}\n  </head>`);
  }

  // Crawlable no-JS content
  html = html.replace(/\s*<!-- seo-prerender -->[\s\S]*?<!-- \/seo-prerender -->/i, "");
  if (route.noscriptHtml) {
    const block = `\n  <!-- seo-prerender -->\n  <noscript>\n    <main id="seo-crawlable-content">\n      ${route.noscriptHtml}\n    </main>\n  </noscript>\n  <!-- /seo-prerender -->`;
    html = html.replace(/<body([^>]*)>/i, `<body$1>${block}`);
  }

  return html;
}

/* ------------------------------------------------------------------ */
/* sitemap.xml / robots.txt / llms.txt / 404                           */
/* ------------------------------------------------------------------ */

export function buildSitemapXml(routes, siteUrl, lastmod = new Date()) {
  const site = normalizeSiteUrl(siteUrl);
  const date = lastmod.toISOString().slice(0, 10);
  const urls = routes
    .filter((r) => r.meta && /index,follow/.test(r.meta.robots || ""))
    .map((r) => {
      const loc = absoluteUrl(site, r.path);
      return `  <url>\n    <loc>${esc(loc)}</loc>\n    <lastmod>${date}</lastmod>\n    <changefreq>${r.changeFreq || "weekly"}</changefreq>\n    <priority>${Number(r.priority || 0.6).toFixed(1)}</priority>\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function buildRobotsTxt(siteUrl) {
  const site = normalizeSiteUrl(siteUrl);
  return `# robots.txt — Royal Car Accessories / RaceX
User-agent: *
Allow: /

# Private storefront and account routes
Disallow: /cart
Disallow: /checkout
Disallow: /login
Disallow: /register
Disallow: /account
Disallow: /admin
Disallow: /order/
Disallow: /booking/
Disallow: /preview-panels.html

# API endpoints are not content pages
Disallow: /api/

Sitemap: ${site}/sitemap.xml
`;
}

export function buildLlmsTxt(siteUrl) {
  const site = normalizeSiteUrl(siteUrl);
  return `# Royal Car Accessories — RaceX Automotive Window Films

> Royal Car Accessories is an automotive accessories studio in Governorpet, Vijayawada, Andhra Pradesh, India. Its window film brand RaceX offers premium automotive window films and advanced automotive glazing technology: "Super Heat Control. Super Clarity."

## Company

- Business: Royal Car Accessories (ROYAL ACCESSORIES)
- Brand: RaceX
- Specialty: Premium automotive window films, solar heat control, UV protection, infrared rejection and optical clarity; plus car accessories and studio upgrades
- Location: ${BUSINESS.fullAddress}
- Phone: ${BUSINESS.phoneDisplay} (${BUSINESS.phoneTel})
- Email: ${BUSINESS.email}
- Primary market: Vijayawada, Andhra Pradesh, India
- Website: ${site}/

## RaceX Product Categories

- RXC — Nano-ceramic window films: 5-year stated warranty, stated up to 89% infrared rejection and 99% UV block, non-metallic.
- RXG — Carbon-infused window films: 3-year stated warranty, stated up to 99% UV block, non-metallic.
- Both lines are engineered for heat management and optical clarity; they are non-metallic and designed not to interfere with GPS or mobile connectivity.
- Note: UV/IR performance does not by itself make an installation road-legal; vehicle glazing is governed by Indian Central Motor Vehicles Rules and applicable standards. Confirm permitted film options with the studio.

## Studio Services

- Paint Protection Film (PPF), ceramic coating, alloy wheels and tyres, 4x4 modification, interior upgrades and custom seat covers, car accessories, Mahindra Thar modifications, sound proofing, premium car audio, lighting upgrades, wheel alignment, performance upgrades, and car detailing.

## Key Pages

- Home: ${site}/
- About RaceX and Royal Car Accessories: ${site}/about
- Services and technology: ${site}/services
- Shop accessories and RaceX window films: ${site}/shop
- RaceX RXC film: ${site}/product/racex-rxc-performance-glass-film-5yr
- RaceX RXG film: ${site}/product/racex-rxg-performance-glass-film-3yr
- Custom seat covers: ${site}/seat-covers
- General products: ${site}/general-products
- Visit and contact: ${site}/visit

## Contact

- Phone: ${BUSINESS.phoneDisplay}
- Email: ${BUSINESS.email}
- Address: ${BUSINESS.fullAddress}
- Google Maps: ${BUSINESS.mapsUrl}
`;
}

export function buildNotFoundHtml(templateHtml, siteUrl) {
  const site = normalizeSiteUrl(siteUrl);
  const route = {
    path: "/404",
    meta: {
      title: "Page Not Found | Royal Car Accessories Vijayawada",
      description: "The page you requested could not be found. Explore RaceX automotive window films and car accessories at Royal Car Accessories, Vijayawada.",
      image: BUSINESS.ogImagePath,
      ogType: "website",
      robots: "noindex,follow",
    },
    jsonLd: [],
    noscriptHtml: `<section><h1>Page not found</h1><p>The page you requested is not available. Continue browsing from our <a href="/">homepage</a> or the <a href="/shop">shop</a>.</p>${contactBlockHtml()}</section>`,
  };
  return renderRouteHtml(templateHtml, route, site);
}

/* ------------------------------------------------------------------ */
/* Writer                                                              */
/* ------------------------------------------------------------------ */

export function writeSeoArtifacts({ outDir, templateHtml, siteUrl, lastmod = new Date() }) {
  const site = normalizeSiteUrl(siteUrl);
  const config = loadStorefrontConfig();
  const catalogue = loadCatalogue();
  const routes = buildSeoRoutes({ config, catalogue, siteUrl: site });

  let writtenPages = 0;
  for (const route of routes) {
    const html = renderRouteHtml(templateHtml, route, site);
    const relative = route.path === "/" ? "index.html" : `${route.path.replace(/^\/+/, "")}/index.html`;
    const target = path.join(outDir, relative);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html, "utf8");
    writtenPages += 1;
  }

  fs.writeFileSync(path.join(outDir, "404.html"), buildNotFoundHtml(templateHtml, site), "utf8");
  fs.writeFileSync(path.join(outDir, "sitemap.xml"), buildSitemapXml(routes, site, lastmod), "utf8");
  fs.writeFileSync(path.join(outDir, "robots.txt"), buildRobotsTxt(site), "utf8");
  fs.writeFileSync(path.join(outDir, "llms.txt"), buildLlmsTxt(site), "utf8");

  return {
    pages: writtenPages,
    sitemapUrls: routes.filter((r) => /index,follow/.test(r.meta.robots || "")).length,
    routes,
  };
}
