/**
 * Post-build SEO validator.
 *
 * Run after `vite build`:  npm run seo:validate
 * Exits non-zero when a blocking issue is found so CI can fail the build.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const FRONTEND_ROOT = path.resolve(__dirname, "..");
const DIST = path.join(FRONTEND_ROOT, "dist");

const errors = [];
const warnings = [];
const stats = { pages: 0, sitemapUrls: 0, productPages: 0, jsonLdBlocks: 0 };

function fail(message) {
  errors.push(message);
}

function warn(message) {
  warnings.push(message);
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, acc);
    else if (entry.name === "index.html") acc.push(full);
  }
  return acc;
}

function extractJsonLd(html) {
  const blocks = [];
  const re = /<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html))) blocks.push(match[1]);
  return blocks;
}

function getTag(html, regex) {
  const m = html.match(regex);
  return m ? decodeEntities(m[1].trim()) : "";
}

function decodeEntities(text) {
  return String(text)
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function attr(html, tagRegex) {
  const m = html.match(tagRegex);
  return m ? decodeEntities(m[1]) : "";
}

function relativeUrlFor(distFile) {
  const rel = path.relative(DIST, distFile).split(path.sep).join("/");
  return "/" + rel.replace(/\/index\.html$/, "").replace(/^index\.html$/, "");
}

function main() {
  if (!fs.existsSync(DIST)) {
    console.error("dist/ not found. Run `npm run build` first.");
    process.exit(1);
  }

  // 1. Required root artifacts
  for (const file of ["index.html", "404.html", "sitemap.xml", "robots.txt", "llms.txt"]) {
    if (!fs.existsSync(path.join(DIST, file))) fail(`Missing required artifact: dist/${file}`);
  }

  // 2. Sitemap checks
  const sitemapPath = path.join(DIST, "sitemap.xml");
  let sitemapUrls = [];
  let siteOrigin = "";
  if (fs.existsSync(sitemapPath)) {
    const xml = read(sitemapPath);
    sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
    stats.sitemapUrls = sitemapUrls.length;
    if (!sitemapUrls.length) fail("sitemap.xml contains no <loc> entries");
    for (const loc of sitemapUrls) {
      let u;
      try {
        u = new URL(loc);
      } catch {
        fail(`sitemap.xml has malformed URL: ${loc}`);
        continue;
      }
      if (!/^https?:$/.test(u.protocol)) fail(`sitemap.xml URL is not http(s): ${loc}`);
      if (!siteOrigin) siteOrigin = u.origin;
      if (u.origin !== siteOrigin) warn(`sitemap.xml mixes origins: ${u.origin} vs ${siteOrigin}`);
      const p = u.pathname.replace(/\/+$/, "") || "/";
      const target = p === "/" ? path.join(DIST, "index.html") : path.join(DIST, p.replace(/^\//, ""), "index.html");
      if (!fs.existsSync(target)) fail(`sitemap URL has no matching static page: ${p}`);
      const first = p.replace(/^\//, "").split("/")[0];
      if (["cart", "checkout", "login", "register", "account", "admin", "order", "booking"].includes(first)) {
        fail(`Private route listed in sitemap: ${p}`);
      }
    }
    if (/\.example(?:$|\/)/i.test(siteOrigin)) {
      warn(`Sitemap uses placeholder domain "${siteOrigin}". Set SITE_URL in the build environment.`);
    }
  }

  // 3. robots.txt checks
  const robotsPath = path.join(DIST, "robots.txt");
  if (fs.existsSync(robotsPath)) {
    const robots = read(robotsPath);
    if (!/^User-agent:\s*\*/im.test(robots)) fail("robots.txt missing `User-agent: *`");
    if (!/^Sitemap:\s*https?:\/\//im.test(robots)) fail("robots.txt missing absolute Sitemap directive");
    for (const prefix of ["/cart", "/checkout", "/account", "/admin", "/api/"]) {
      if (!robots.includes(`Disallow: ${prefix}`)) fail(`robots.txt missing Disallow: ${prefix}`);
    }
  }

  // 4. llms.txt checks
  const llmsPath = path.join(DIST, "llms.txt");
  if (fs.existsSync(llmsPath)) {
    const llms = read(llmsPath);
    for (const needle of ["RXC", "RXG", "Royal Car Accessories", "Vijayawada", "63099 41111"]) {
      if (!llms.includes(needle)) fail(`llms.txt missing expected business detail: ${needle}`);
    }
  }

  // 5. 404 page
  const notFoundPath = path.join(DIST, "404.html");
  if (fs.existsSync(notFoundPath)) {
    const html = read(notFoundPath);
    if (!/name="robots"\s+content="noindex/i.test(html)) fail("404.html should be noindex");
  }

  // 6. Every prerendered page
  const titles = new Map();
  const descriptions = new Map();
  const pages = walkHtml(DIST);

  for (const file of pages) {
    stats.pages += 1;
    const html = read(file);
    const urlPath = relativeUrlFor(file);
    const label = `dist${urlPath === "/" ? "/index.html" : urlPath + "/index.html"}`;

    if (html.includes("%SITE_URL%")) fail(`${label}: unreplaced %SITE_URL% token`);

    const title = getTag(html, /<title>([\s\S]*?)<\/title>/i);
    if (!title) fail(`${label}: empty <title>`);
    else if (title.length > 70) warn(`${label}: title is ${title.length} chars (>70): "${title}"`);

    const description = attr(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!description) fail(`${label}: missing meta description`);
    else {
      if (description.length > 170) warn(`${label}: description is ${description.length} chars (>170)`);
      if (description.length < 50) warn(`${label}: description is very short (${description.length})`);
    }

    const canonical = attr(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canonical) fail(`${label}: missing canonical`);
    else if (!/^https?:\/\//i.test(canonical)) fail(`${label}: canonical is not absolute: ${canonical}`);

    if (!/<meta\s+property="og:title"/i.test(html)) fail(`${label}: missing og:title`);
    if (!/<meta\s+property="og:image"/i.test(html)) fail(`${label}: missing og:image`);
    if (!/<meta\s+name="twitter:card"/i.test(html)) fail(`${label}: missing twitter:card`);

    const blocks = extractJsonLd(html);
    if (!blocks.length) fail(`${label}: no JSON-LD`);
    let types = [];
    blocks.forEach((block, i) => {
      try {
        const parsed = JSON.parse(block);
        const collect = (node) => {
          if (!node || typeof node !== "object") return;
          if (Array.isArray(node)) return node.forEach(collect);
          if (node["@type"]) types.push(node["@type"]);
          if (node["@graph"]) collect(node["@graph"]);
        };
        collect(parsed);
      } catch (err) {
        fail(`${label}: JSON-LD block #${i + 1} is invalid JSON (${err.message})`);
      }
    });
    stats.jsonLdBlocks += blocks.length;

    if (!types.includes("Organization")) fail(`${label}: JSON-LD missing Organization (base graph)`);
    if (!types.includes("AutoPartsStore")) fail(`${label}: JSON-LD missing AutoPartsStore (LocalBusiness)`);

    if (urlPath === "/") {
      if (!types.includes("FAQPage")) fail("Home page JSON-LD missing FAQPage");
    }
    if (urlPath.startsWith("/product/")) {
      stats.productPages += 1;
      if (!types.includes("Product")) fail(`${label}: product page JSON-LD missing Product`);
      if (!types.includes("BreadcrumbList")) fail(`${label}: product page JSON-LD missing BreadcrumbList`);
      if (!/"priceCurrency"\s*:\s*"INR"/.test(html)) fail(`${label}: product page missing INR Offer`);
      if (!/<noscript>[\s\S]*<h1>/i.test(html)) fail(`${label}: missing crawlable <noscript> content with <h1>`);
    }
    if (!types.includes("BreadcrumbList") && urlPath !== "/" && !urlPath.startsWith("/seat-covers/") && urlPath !== "/seat-covers") {
      warn(`${label}: no BreadcrumbList`);
    }

    if (urlPath === "/") {
      if (!html.includes('id="seo-crawlable-content"')) fail(`${label}: missing prerendered <noscript> main`);
      if (!/FAQPage/.test(html)) fail(`${label}: home JSON-LD missing FAQPage`);
    }

    if (titles.has(title)) fail(`Duplicate <title> on ${label} and ${titles.get(title)}: "${title}"`);
    else titles.set(title, label);

    if (description && descriptions.has(description)) {
      fail(`Duplicate meta description on ${label} and ${descriptions.get(description)}`);
    } else if (description) {
      descriptions.set(description, label);
    }
  }

  // 7. Key routes expected to exist
  const mustExist = ["/about", "/services", "/visit", "/shop", "/seat-covers", "/general-products"];
  for (const p of mustExist) {
    if (!fs.existsSync(path.join(DIST, p.replace(/^\//, ""), "index.html"))) {
      fail(`Expected prerendered page missing: ${p}`);
    }
  }
  for (const slug of ["racex-rxc-performance-glass-film-5yr", "racex-rxg-performance-glass-film-3yr"]) {
    if (!fs.existsSync(path.join(DIST, "product", slug, "index.html"))) {
      fail(`Expected RaceX product page missing: /product/${slug}`);
    }
  }

  // 8. Inline scripts must not contain leftover schema injection helpers
  const homeHtml = read(path.join(DIST, "index.html"));
  const organizationCount = (homeHtml.match(/"@type"\s*:\s*"Organization"/g) || []).length;
  if (organizationCount !== 1) fail(`Home page should declare Organization exactly once, found ${organizationCount}`);

  report();
}

function report() {
  console.log("\n=== SEO validation report ===");
  console.log(`Prerendered pages: ${stats.pages}`);
  console.log(`Sitemap URLs:      ${stats.sitemapUrls}`);
  console.log(`Product pages:     ${stats.productPages}`);
  console.log(`JSON-LD blocks:    ${stats.jsonLdBlocks}`);
  if (warnings.length) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const w of warnings.slice(0, 40)) console.log(`  ⚠ ${w}`);
    if (warnings.length > 40) console.log(`  … and ${warnings.length - 40} more`);
  }
  if (errors.length) {
    console.log(`\nErrors (${errors.length}):`);
    for (const e of errors.slice(0, 60)) console.log(`  ✖ ${e}`);
    if (errors.length > 60) console.log(`  … and ${errors.length - 60} more`);
    console.error("\nSEO validation FAILED.");
    process.exit(1);
  }
  console.log("\nSEO validation PASSED.");
}

main();
