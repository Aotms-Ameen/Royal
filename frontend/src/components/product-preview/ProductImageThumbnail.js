/**
 * RACEX — Reusable Square Product Thumbnail Button
 * Clicking the thumbnail ONLY opens the click-to-zoom lightbox preview; it
 * never selects the product or modifies the Build Summary.
 */

import { openProductLightbox } from "./ProductImageLightbox.js";
import { PRODUCT_FALLBACK_SVG_URI, attachImageFallback } from "./ProductImageFallback.js";

function escapeAttr(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/**
 * Renders a compact square thumbnail button with gold border and hover zoom indicator.
 * @param {Object} opts
 * @param {string} opts.src
 * @param {string} [opts.alt]
 * @param {string} [opts.title]
 * @param {string} [opts.subtitle]
 * @param {"existing" | "generated"} [opts.imageSource]
 * @returns {string}
 */
export function renderProductThumbnailHtml({ src, alt = "", title = "", subtitle = "", imageSource = "existing" }) {
  const safeSrc = src || PRODUCT_FALLBACK_SVG_URI;
  const label = title || alt || "Product";
  return `
    <button
      type="button"
      class="sr3d-item-thumb"
      data-zoom-src="${escapeAttr(safeSrc)}"
      data-zoom-alt="${escapeAttr(alt || label)}"
      data-zoom-title="${escapeAttr(label)}"
      data-zoom-sub="${escapeAttr(subtitle || "")}"
      data-zoom-source="${escapeAttr(imageSource || "existing")}"
      aria-label="Preview image for ${escapeAttr(label)}"
      title="Click to enlarge ${escapeAttr(label)}"
    >
      <img src="${escapeAttr(safeSrc)}" alt="${escapeAttr(alt || label)}" loading="lazy" draggable="false" />
      <span class="sr3d-item-thumb-zoom" aria-hidden="true">&#x2922;</span>
    </button>
  `;
}

/**
 * Attaches click-to-zoom and graceful error-fallback listeners to all thumbnails
 * inside `rootEl`. Stops propagation so product selection stays completely separate.
 * @param {HTMLElement | null} rootEl
 */
export function bindProductThumbnails(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll(".sr3d-item-thumb").forEach((btn) => {
    const img = btn.querySelector("img");
    if (img) attachImageFallback(img);
    if (btn.dataset.racexZoomBound === "1") return;
    btn.dataset.racexZoomBound = "1";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openProductLightbox({
        src: btn.getAttribute("data-zoom-src") || (img && img.src) || "",
        alt: btn.getAttribute("data-zoom-alt") || "",
        title: btn.getAttribute("data-zoom-title") || "",
        subtitle: btn.getAttribute("data-zoom-sub") || "",
        imageSource: btn.getAttribute("data-zoom-source") === "generated" ? "generated" : "existing",
        triggerEl: btn
      });
    });
  });
}
