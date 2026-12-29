/**
 * RACEX — Graceful SVG Fallback for Product Thumbnails & Lightbox Previews
 * Ensures broken image icons never appear anywhere in the configurator.
 */

const FALLBACK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
  <rect width="240" height="240" rx="18" fill="#101217"/>
  <rect x="8" y="8" width="224" height="224" rx="14" fill="none" stroke="#d4a437" stroke-opacity="0.45" stroke-width="2"/>
  <circle cx="120" cy="108" r="34" fill="none" stroke="#d4a437" stroke-opacity="0.7" stroke-width="2.5"/>
  <path d="M104 108h32M120 92v32" stroke="#fbc131" stroke-width="2.5" stroke-linecap="round"/>
  <text x="120" y="176" text-anchor="middle" fill="#fbc131" font-family="'Race Sport', 'Oxanium', Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="2">RACEX</text>
  <text x="120" y="196" text-anchor="middle" fill="#8b92a0" font-family="'JetBrains Mono', monospace" font-size="9" letter-spacing="1.6">IMAGE UNAVAILABLE</text>
</svg>`;

export const PRODUCT_FALLBACK_SVG_URI =
  `data:image/svg+xml;charset=utf-8,${encodeURIComponent(FALLBACK_SVG)}`;

/**
 * Attaches a one-shot error fallback handler to an <img> element.
 * @param {HTMLImageElement | null} imgEl
 */
export function attachImageFallback(imgEl) {
  if (!imgEl || imgEl.dataset.racexFallbackBound === "1") return;
  imgEl.dataset.racexFallbackBound = "1";
  imgEl.addEventListener("error", () => {
    if (imgEl.dataset.racexFallbackApplied === "1") return;
    imgEl.dataset.racexFallbackApplied = "1";
    imgEl.src = PRODUCT_FALLBACK_SVG_URI;
  });
}
