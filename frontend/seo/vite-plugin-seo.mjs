/**
 * Vite plugin that wires the SEO artifact generator into dev + build.
 *
 * Build (`vite build`):
 *   - replaces %SITE_URL% tokens in index.html
 *   - after bundling, writes prerendered HTML for every indexable route plus
 *     sitemap.xml, robots.txt, llms.txt and 404.html into dist/
 *
 * Dev (`vite dev`):
 *   - replaces %SITE_URL% tokens (uses SITE_URL env or http://localhost:5173)
 *   - serves generated robots.txt / sitemap.xml / llms.txt
 */
import fs from "node:fs";
import path from "node:path";
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  buildSeoRoutes,
  loadCatalogue,
  loadStorefrontConfig,
  writeSeoArtifacts,
} from "./site.mjs";
import { normalizeSiteUrl } from "./shared.mjs";

function resolveSiteUrl(mode, configuredFromEnv) {
  const configured = process.env.SITE_URL || process.env.VITE_SITE_URL || configuredFromEnv || "";
  if (configured) return normalizeSiteUrl(configured);
  if (mode === "development") return "http://localhost:5173";
  return normalizeSiteUrl("");
}

export function vitePluginSeo(options = {}) {
  const configuredSite = options.siteUrl || process.env.SITE_URL || process.env.VITE_SITE_URL || "";
  let siteUrl = resolveSiteUrl("production", configuredSite);
  let outDir = "dist";
  let root = process.cwd();
  let warned = false;

  return {
    name: "royal-seo",
    enforce: "post",

    configResolved(config) {
      root = config.root;
      outDir = config.build.outDir;
      const configured = process.env.SITE_URL || process.env.VITE_SITE_URL || configuredSite || "";
      siteUrl = resolveSiteUrl(config.mode, configuredSite);
      if (!configured) {
        this.warn(
          "[seo] SITE_URL / VITE_SITE_URL is not set — using " +
            siteUrl +
            ". Set SITE_URL to your production origin before deploying.",
        );
      }
    },

    transformIndexHtml(html) {
      return html.replace(/%SITE_URL%/g, siteUrl);
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url || "").split("?")[0];
        if (urlPath !== "/robots.txt" && urlPath !== "/sitemap.xml" && urlPath !== "/llms.txt") {
          return next();
        }
        try {
          const site = normalizeSiteUrl(
            process.env.SITE_URL || process.env.VITE_SITE_URL || configuredSite || "http://localhost:5173",
          );
          let body;
          if (urlPath === "/robots.txt") body = buildRobotsTxt(site);
          else if (urlPath === "/llms.txt") body = buildLlmsTxt(site);
          else {
            const routes = buildSeoRoutes({ config: loadStorefrontConfig(), catalogue: loadCatalogue(), siteUrl: site });
            body = buildSitemapXml(routes, site);
          }
          res.setHeader("Content-Type", urlPath.endsWith(".xml") ? "application/xml; charset=utf-8" : "text/plain; charset=utf-8");
          res.end(body);
        } catch (error) {
          next(error);
        }
      });
    },

    closeBundle() {
      if (!warned && siteUrl.includes(".example")) {
        warned = true;
        console.warn(
          "[seo] WARNING: SITE_URL is a placeholder (" + siteUrl + "). Canonical URLs, sitemap and structured data will be wrong until SITE_URL is configured.",
        );
      }
      const distDir = path.resolve(root, outDir);
      const indexFile = path.join(distDir, "index.html");
      if (!fsExists(indexFile)) return;
      const templateHtml = fsRead(indexFile);
      const result = writeSeoArtifacts({ outDir: distDir, templateHtml, siteUrl });
      console.log(`[seo] prerendered ${result.pages} pages, sitemap URLs: ${result.sitemapUrls}`);
    },
  };
}

function fsExists(file) {
  return fs.existsSync(file);
}
function fsRead(file) {
  return fs.readFileSync(file, "utf8");
}
