/**
 * GA4 analytics (optional, privacy-conscious).
 *
 * Loads only when VITE_GA_MEASUREMENT_ID is configured at build time.
 * SPA page views are tracked manually from `racex:route-rendered` so
 * client-side navigation produces accurate page_view events.
 */
const MEASUREMENT_ID = String(import.meta.env.VITE_GA_MEASUREMENT_ID || "").trim();
const GA_ID_PATTERN = /^G-[A-Z0-9]{4,}$/i;

let analyticsReady = false;
let lastTrackedPath = "";
let lastTrackedAt = 0;

function ensureGtag() {
  if (analyticsReady) return true;
  if (!MEASUREMENT_ID || !GA_ID_PATTERN.test(MEASUREMENT_ID)) return false;
  if (typeof window === "undefined") return false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
    currency: "INR",
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);
  analyticsReady = true;
  return true;
}

function gtagEvent(name, params) {
  if (!ensureGtag() || typeof window.gtag !== "function") return;
  window.gtag("event", name, params || {});
}

function currentPath() {
  return (window.location.pathname || "/") + (window.location.search || "");
}

function trackPageView(path, detail) {
  const now = Date.now();
  // Collapse duplicate route events fired within a short window.
  if (path === lastTrackedPath && now - lastTrackedAt < 1500) return;
  lastTrackedPath = path;
  lastTrackedAt = now;
  gtagEvent("page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
    page_referrer: document.referrer || undefined,
  });
  if (detail && detail.route === "product" && detail.product) {
    const product = detail.product;
    gtagEvent("view_item", {
      currency: "INR",
      value: product.pricePaise != null ? Number(product.pricePaise) / 100 : undefined,
      items: [
        {
          item_id: product.id || product.slug,
          item_name: product.name,
          item_category: product.category,
          price: product.pricePaise != null ? Number(product.pricePaise) / 100 : undefined,
        },
      ],
    });
  }
}

function initAnalytics() {
  if (typeof window === "undefined") return;
  if (!MEASUREMENT_ID || !GA_ID_PATTERN.test(MEASUREMENT_ID)) return;
  ensureGtag();

  window.addEventListener("racex:route-rendered", (event) => {
    const detail = (event && event.detail) || {};
    const path = (detail.path || currentPath() || "/").split("#")[0];
    trackPageView(path, detail);
  });

  // Conversion / contact intents
  window.addEventListener("racex:enquiry-submit", (event) => {
    const detail = (event && event.detail) || {};
    gtagEvent("generate_lead", {
      lead_source: detail.source || "website_enquiry",
      value: undefined,
      currency: "INR",
    });
  });

  document.addEventListener(
    "click",
    (event) => {
      const anchor = event.target && event.target.closest ? event.target.closest("a[href]") : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (/^tel:/i.test(href)) {
        gtagEvent("phone_click", { link_url: href });
      } else if (/^mailto:/i.test(href)) {
        gtagEvent("email_click", { link_url: href });
      } else if (/wa\.me|api\.whatsapp\.com|whatsapp/i.test(href)) {
        gtagEvent("whatsapp_click", { link_url: href });
      } else if (/google\.[a-z.]+\/maps/i.test(href)) {
        gtagEvent("directions_click", { link_url: href });
      }
    },
    { capture: true, passive: true },
  );
}

initAnalytics();
