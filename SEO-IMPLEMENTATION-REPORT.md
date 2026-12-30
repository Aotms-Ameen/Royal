# SEO & AEO Implementation Report — Royal Car Accessories / RaceX

**Date:** 2026-12-30
**Scope:** Technical SEO, on-page SEO, local SEO, structured data (JSON-LD), AEO (`llms.txt` + FAQ), analytics hooks, validation — implemented across 5 phases as requested in `SEO MASTER PROMPT.md`.
**Business:** Royal Car Accessories (ROYAL ACCESSORIES) · **Brand:** RaceX · **Location:** Governorpet, Vijayawada, Andhra Pradesh, India.

---

## 1. Website audit — what the site actually is

The prompt assumed a typical React/Next.js marketing site. The real repository is different, and the SEO work was engineered around what exists (no rebuild, no visual redesign, no removed features):

| Layer | Actual implementation |
|---|---|
| Frontend | Vite 8 + **vanilla JS single-page app** (`frontend/public/app/main.js`, ~9.7k lines), hash routing originally (`#/shop`, `#/product/<slug>`), Three.js hero/showroom |
| Catalogue | `frontend/public/app/products.js` sets `window.RACEX_CATALOGUE_SEED` — **278 published products**; categories include *Car Glass Films* (2 SKUs: `racex-rxc-performance-glass-film-5yr`, `racex-rxg-performance-glass-film-3yr`), LED Headlight Bulbs, LED Projectors, Android Systems, Android Frames (218), Car Speakers, Horns, Headrests & Cushions, General Products (39) |
| Config | `frontend/public/app/config.js` (contact, services, seat-cover makes/models, navigation) |
| Backend | Express 5 + Prisma + MongoDB Atlas (`backend/`) — API only, no server-rendered pages |
| Hosting | Vercel static frontend with `/api/*` rewrite to Render backend |

**Core SEO problem:** a hash-routed SPA has one crawlable HTML document. Every product/category lived at `/#/product/...`, which search engines do not index as separate pages.

**Solution chosen (confirmed with user):** keep the SPA untouched at runtime, but generate **294 real static HTML pages** (one per indexable path) at build time, each with its own `<title>`, meta description, canonical, Open Graph/Twitter tags, JSON-LD, and crawlable `<noscript>` content — and make the SPA router **path-aware** so `/about`, `/shop`, `/product/<slug>` etc. work directly and via client-side navigation while old `#/...` links keep working and get normalised to clean paths.

Also confirmed with user:
- Business details from the prompt are now used **everywhere** (phone `63099 41111`, email `royalaccessories7712racex@gmail.com`, "Governorpet" spelling) in config, visible UI, schema and `llms.txt`.
- Domain is configured through the **`SITE_URL`** environment variable at build time.

---

## 2. Phase-by-phase implementation

### Phase 1 — Foundation
- **`frontend/seo/shared.mjs`** — single source of truth for business info (`BUSINESS`), 11 FAQ entries (`FAQS`), static route metadata (`STATIC_ROUTE_META`), JSON-LD builders (`organizationGraph`, `webPageSchema`, `productSchema`, `breadcrumbList`, `faqPage`), helpers for product/seat-cover metadata and private-route detection. Browser-safe (shared by build and runtime).
- **`frontend/index.html`** — full head rewrite: `lang="en-IN"`, title, meta description, robots (`index,follow,max-image-preview:large,max-snippet:-1`), author, theme-color, geo meta, canonical `%SITE_URL%/`, Open Graph (site_name, locale, url, image 1200×630, alt), Twitter `summary_large_image`, icons, font preload/preconnect with `display=swap`, and the **base JSON-LD entity graph** (Organization + WebSite + AutoPartsStore/LocalBusiness, linked by `@id`, no fabricated hours or geo coordinates).
- **`frontend/seo/vite-plugin-seo.mjs`** — Vite plugin: replaces `%SITE_URL%`, serves `/robots.txt`, `/sitemap.xml`, `/llms.txt` in dev, and on build (`closeBundle`) prerenders all route HTML plus `404.html`, `sitemap.xml`, `robots.txt`, `llms.txt`. Warns when `SITE_URL` is unset/placeholder.
- **`frontend/vite.config.js`** — plugin wired with `siteUrl: env.SITE_URL || env.VITE_SITE_URL`.
- **`frontend/vercel.json`** — `trailingSlash:false`, `cleanUrls:true`, security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), cache headers for `/assets`, `/app`, sitemap/robots/llms, API rewrite, SPA fallback (static files still take precedence, so prerendered pages are served first).
- **`frontend/preview-panels.html`** — `noindex,nofollow`.
- **`frontend/.env.example`** — documents `SITE_URL` and `VITE_GA_MEASUREMENT_ID`.

### Phase 2 — Prerendered path pages + path-aware router
- **`frontend/seo/site.mjs`** — build-time generator producing per-route HTML for: `/`, `/about`, `/services`, `/visit`, `/shop`, `/general-products`, `/seat-covers`, 9 seat-cover brand pages (`/seat-covers/<make>`), and **all 278 product pages** (`/product/<slug>`) — 294 pages total. Each page gets rewritten title/description/robots/canonical/OG/Twitter, a managed route JSON-LD block, and a `<noscript><main id="seo-crawlable-content">` with real headings, prices (with 18% GST note), specs, variants, compatibility, internal links, and the regulatory note for glass films. Also emits `404.html` (`noindex`), `sitemap.xml` (all 294 indexable URLs with lastmod/changefreq/priority), `robots.txt` (disallows cart/checkout/login/register/account/admin/order/booking/preview-panels/api, declares sitemap), and `llms.txt`.
- **`frontend/public/app/main.js`** — router updated:
  - `readRouteFromLocation()` reads `#/...` or clean path; `normalizeLocationToPath()` rewrites hash URLs to clean paths via `replaceState`; `navigateToPath()` uses `pushState`; `popstate` listener; internal link click interceptor converts `#/...` and root-relative links to SPA navigation.
  - Emits `racex:route-rendered` (`{route, path, product?}`) after each render, and `racex:enquiry-submit` after enquiry success.
- **`frontend/src/components/indexHtml.js`** — shell routing made path-aware; footer links and contact details updated; old duplicated JS-injected schema removed.

### Phase 3 — Structured data (JSON-LD)
- **Every page:** base `@graph` with `Organization` (`#organization`, brand `RaceX`, address, phone, email, `sameAs` Maps), `WebSite` (`#website`), `AutoPartsStore` (`#localbusiness`, address, areaServed City/State/Country, `parentOrganization`, `brand`, `hasMap`, `currenciesAccepted: INR`).
- **Home:** `FAQPage` built from the 11 visible FAQs.
- **Static pages & seat-cover pages:** `WebPage` + `BreadcrumbList`.
- **Product pages (278):** `WebPage` + `BreadcrumbList` (Home → Shop → Product) + `Product` (`sku`, `brand`, `category`, `image[]`, `offers` with INR price from paise, `InStock`/`OutOfStock`, `NewCondition`, `seller`, and `additionalProperty` from specs).
- **Client-side (`frontend/src/seo/runtime.js`):** on every `racex:route-rendered` event, updates title, description, robots, canonical, OG/Twitter tags and swaps the route JSON-LD block (home → FAQPage; product → WebPage/Breadcrumb/Product using live product data; `/seat-covers/<make>` and `/seat-covers/<make>/<model>` → dynamic make/model metadata + breadcrumbs; private routes → `noindex,nofollow`).

### Phase 4 — On-page SEO & AEO
- **Visible FAQ section** added to the homepage (`#section-faq`, 11 `<h3>` questions + answers) exactly mirroring the `FAQPage` JSON-LD — consistent on-page + structured content.
- **Regulatory compliance note** displayed on glass-film product detail pages and on home/about/services/shop/prerendered glass-film content (CMVR context; explicitly not legal advice; UV/IR performance ≠ road legality).
- **Contact details corrected** across `config.js`, `indexHtml.js`, footer, and `main.js` (phone `63099 41111` / `tel:+916309941111`, email, Governorpet address, Maps URL).
- **FAQ/AEO CSS** in `frontend/src/styles/SeoSections.css` (imported by `src/main.js`); responsive 2-column → 1-column.
- **Titles/meta tuned** to be unique and concise per route and per product (long SKU names lead with the vehicle fitment to keep sibling frames distinct; verified zero duplicate titles/descriptions across all 294 pages).

### Phase 5 — Analytics, performance, validation, docs
- **`frontend/src/seo/analytics.js`** — GA4 loaded **only** when `VITE_GA_MEASUREMENT_ID` matches `G-XXXX` (blank = no script). `send_page_view:false`, manual `page_view` per SPA route (deduped), `view_item` on product routes, `generate_lead` on enquiry submit, and delegated `phone_click`, `email_click`, `whatsapp_click`, `directions_click`.
- **Performance:** existing code-splitting preserved (Three.js vendors separated, showroom lazy-loaded); font preload + `display=swap`; static HTML pages carry crawlable content without JS.
- **`frontend/seo/validate.mjs`** + npm scripts `seo:validate` and `build:seo` (`vite build && node seo/validate.mjs`). Validator checks artifacts, sitemap↔files consistency, private-route exclusion, robots directives, `llms.txt` content, per-page title/description/canonical/OG/Twitter, JSON-LD parse and required types, Product Offer currency, `<noscript>` h1, duplicate titles/descriptions, unreplaced tokens.
- **Build run (test `SITE_URL=https://royalaccessories.in`):**
  - `[seo] prerendered 294 pages, sitemap URLs: 294`
  - Validation: **PASSED** — 294 pages, 294 sitemap URLs, 278 product pages, 1159 JSON-LD blocks, 1 warning (home description is the 194-character copy supplied in the prompt; intentionally kept).

### Phase 6 — Per-section on-page SEO (each homepage section and page view)
- **Homepage sections** (`frontend/public/app/main.js`):
  - Hero: visually hidden `<h2>` with the RaceX / Vijayawada keyword context (the visible `h1` stays unchanged).
  - `#section-services`: keyword intro paragraph with internal links to the RXC glass film product, `/shop` and `/about`.
  - `#section-dismantle` (3D showroom): visually hidden `<h2>` describing the showroom (Android systems, LED bulbs, glass films, speakers, seat covers, mats).
  - `#section-featured-shop`: intro paragraph naming RaceX glass films, LED bulbs/projectors, Android frames, stereos, speakers; GST-inclusive pricing note; link to `/shop`.
  - `#section-general-products`: intro listing the everyday categories with links to `/general-products` and `/seat-covers`.
  - `#section-visit`: additional paragraph linking `/services`, `/seat-covers` and `/shop`.
  - `#section-faq`: already added in Phase 4.
- **Page views** (`main.js`):
  - Shop page: `.page-intro` with catalogue keywords, GST note and links to `/seat-covers` and `/general-products`.
  - General Products page: `.page-intro` with category keywords and link to `/shop`.
  - Seat covers collection page: breadcrumb is now clickable (`/seat-covers`, `/seat-covers/<make>`), plus an intro paragraph naming Nappa leather / art leather / suede with links to `/shop` and `/visit`.
  - Product detail page: breadcrumb expanded to `HOME / PRODUCTS / <category> / <product>` with real links (`#/`, `#/shop`, `#/shop?cat=<category>`) and `aria-current="page"`; new `.pdp-internal-links` block after the booking/fitment notes linking back to the category listing, `/services` and `/visit`.
- **Global shell** (`frontend/src/components/indexHtml.js`): footer link columns expanded — STUDIO adds *RaceX Window Films*, STORE adds *Seat Covers* and *General Products*, CONNECT adds *Email us* and *Get directions* (Google Maps). Removed the unused legacy `injectStructuredData()` helper (it contained the old phone number and "Governerpet" typo and was never called).
- **Structured data per section/page** (`seo/shared.mjs`, `seo/site.mjs`, `src/seo/runtime.js`):
  - `STATIC_ROUTE_META` now carries a semantic `schemaType` — `AboutPage` (`/about`), `ContactPage` (`/visit`), `CollectionPage` (`/shop`, `/services`, `/general-products`, `/seat-covers`) — and `webPageSchema()` honours it, so build-time and runtime JSON-LD stay identical.
  - `/services` additionally emits an `ItemList` of `Service` items (`servicesItemList()`) built from the live `config.js` services (name, description, category, areaServed, provider) — no invented services or prices.
- **Styles** (`frontend/src/styles/SeoSections.css`): `.section-intro`, `.page-intro`, `.pdp-internal-links` typography and link colours, plus hover/colour rules for the linked PDP and seat-cover breadcrumbs.
- **Re-validated:** `node --check` clean; `npm run build:seo` → 294 pages, 294 sitemap URLs, 278 product pages, **1160** JSON-LD blocks, 1 warning (home description 194 chars, intentionally kept) — **SEO validation PASSED**.

---

## 3. Files added / changed

**New**
- `frontend/seo/shared.mjs` (business/FAQ/route metadata + JSON-LD builders)
- `frontend/seo/site.mjs` (route HTML, sitemap, robots, llms, 404 generator)
- `frontend/seo/vite-plugin-seo.mjs` (Vite integration)
- `frontend/seo/validate.mjs` (post-build validator)
- `frontend/src/seo/runtime.js` (SPA head + JSON-LD sync)
- `frontend/src/seo/analytics.js` (GA4, env-gated)
- `frontend/src/styles/SeoSections.css` (FAQ + compliance note styles)
- `SEO-IMPLEMENTATION-REPORT.md` (this file)

**Modified**
- `frontend/index.html` (head metadata + base JSON-LD)
- `frontend/vite.config.js` (SEO plugin)
- `frontend/vercel.json` (headers, caching, rewrites)
- `frontend/package.json` (`seo:validate`, `build:seo`)
- `frontend/.env.example` (`SITE_URL`, `VITE_GA_MEASUREMENT_ID`)
- `frontend/preview-panels.html` (noindex)
- `frontend/public/app/main.js` (path routing, events, FAQ section, compliance note, contact details)
- `frontend/public/app/config.js` (contact details)
- `frontend/src/components/indexHtml.js` (path-aware shell, footer, removed duplicate schema)
- `frontend/src/main.js` (imports CSS + SEO runtime + analytics)

---

## 4. Keyword mapping

| Intent | Primary keywords | Landing route(s) |
|---|---|---|
| Brand | `RaceX`, `RaceX window films`, `Royal Car Accessories` | `/`, `/about` |
| Product (films) | `RaceX RXC nano ceramic film`, `RaceX RXG carbon film`, `automotive window film Vijayawada`, `car window tint Vijayawada` | `/product/racex-rxc-performance-glass-film-5yr`, `/product/racex-rxg-performance-glass-film-3yr`, `/shop` |
| Technology | `nano ceramic window film`, `carbon infused window film`, `infrared rejection film`, `UV protection car glass`, `non metallic window film` | `/`, `/about`, `/services`, product pages |
| Informational / AEO | `what are automotive window films`, `benefits of window films`, `what is infrared rejection`, `do window films affect GPS` | Home FAQ (`#section-faq` + FAQPage) |
| Local | `car accessories Governorpet`, `Royal Car Accessories Vijayawada`, `car window film fitment Vijayawada` | `/visit`, `/`, `/services` |
| Transactional / category | `custom seat covers Vijayawada`, `LED headlight bulbs Vijayawada`, `Android stereo frame <car model>`, `car accessories online Vijayawada` | `/shop`, `/seat-covers`, `/seat-covers/<make>`, `/general-products`, product pages |

**Note on RXP:** the prompt lists an RXP premium tier, but the verified catalogue contains only **RXC** (5-year nano-ceramic) and **RXG** (3-year carbon-infused). RXP is intentionally **not** published or described as a live product (no fabricated SKUs). If RXP launches, add the product to `products.js` and extend `about`/`FAQ` copy.

---

## 5. External / manual steps still required (cannot be done from code)

1. **Set `SITE_URL`** in Vercel → Project → Settings → Environment Variables (production domain, `https://`, no trailing slash) **before** the production build. Without it the build warns and emits `https://royal-accessories.example` in canonicals/sitemap.
2. **Google Search Console:** add the property, verify (HTML tag via `frontend/index.html` or DNS), submit `https://<domain>/sitemap.xml`.
3. **Bing Webmaster Tools:** import from GSC; optionally configure IndexNow with a key file in `frontend/public/` and submit the sitemap.
4. **GA4:** create a web stream and set `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in Vercel. Events already wired: `page_view`, `view_item`, `generate_lead`, `phone_click`, `email_click`, `whatsapp_click`, `directions_click`.
5. **Google Business Profile:** ensure NAP matches `#2B, Beside New Andhra Hospital, Beside 5th Number Bus Stop, Governorpet, Vijayawada – 520002`, phone `63099 41111`, email and `https://<domain>/`.
6. **Confirm opening hours:** config currently shows `"Open · Closes 9 PM"`. Opening hours were deliberately **not** added to `AutoPartsStore` JSON-LD or `llms.txt`. Once confirmed, add `openingHoursSpecification` to the base graph in `frontend/index.html` and `organizationGraph()` in `seo/shared.mjs`.
7. **Rich Results / schema test:** after deploying, run representative URLs (`/`, `/about`, `/product/racex-rxc-performance-glass-film-5yr`, `/seat-covers/maruti-suzuki`) through Google Rich Results Test and Schema.org validator.
8. **Model-level seat-cover pages** (`/seat-covers/<make>/<model>`) are handled dynamically at runtime (metadata + breadcrumbs) but not prerendered or sitemapped, since only brand-level pages are linked and indexed.
9. **Vercel rewrite check:** confirm `cleanUrls` + `trailingSlash:false` serve `dist/<route>/index.html` and that `/404` returns `404.html` with status 404. In `vercel.json` the SPA fallback destination `/index.html` is unchanged; consider adding an explicit 404 rewrite if soft-404s appear.

---

## 6. Validation commands

```bash
cd frontend
npm run build          # Vite build + SEO prerender (reads SITE_URL)
npm run seo:validate   # standalone post-build SEO validator
npm run build:seo      # build + validate in one step (use in CI)
```

Current status: build succeeds, validator **PASSED** (294 pages, 294 sitemap URLs, 278 product pages).
