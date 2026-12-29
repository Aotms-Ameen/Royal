/**
 * RACEX — Reusable Configurator Product Card
 * Renders a compact horizontal product listing row with:
 *   - Independent clickable square thumbnail (opens zoom lightbox ONLY)
 *   - Independent selection button (name, optional subtitle, price)
 */

import { renderProductThumbnailHtml } from "./ProductImageThumbnail.js";

function escapeHtml(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * @param {Object} opts
 * @param {import('../../data/product-images/index.js').ProductImage} opts.imageEntry
 * @param {string} opts.title
 * @param {string} [opts.subtitle]
 * @param {string} opts.priceLabel
 * @param {boolean} opts.isActive
 * @param {string} opts.selectAttrName  e.g. "data-sku-select" or "data-clus-theme"
 * @param {string} opts.selectAttrValue
 * @returns {string}
 */
export function renderConfiguratorProductCardHtml({
  imageEntry,
  title,
  subtitle = "",
  priceLabel = "",
  isActive = false,
  selectAttrName,
  selectAttrValue
}) {
  const thumbHtml = renderProductThumbnailHtml({
    src: imageEntry && imageEntry.imagePath ? imageEntry.imagePath : "",
    alt: (imageEntry && imageEntry.altText) || title,
    title,
    subtitle: [subtitle, priceLabel].filter(Boolean).join(" · "),
    imageSource: (imageEntry && imageEntry.imageSource) || "existing"
  });

  return `
    <div class="sr3d-model-item ${isActive ? "is-active" : ""}">
      ${thumbHtml}
      <button
        type="button"
        class="sr3d-model-select"
        ${escapeHtml(selectAttrName)}="${escapeHtml(selectAttrValue)}"
        aria-pressed="${isActive ? "true" : "false"}"
      >
        <span class="sr3d-model-info">
          <span class="sr3d-model-name">${escapeHtml(title)}</span>
          ${subtitle ? `<span class="sr3d-model-sub">${escapeHtml(subtitle)}</span>` : ""}
        </span>
        ${priceLabel ? `<span class="sr3d-model-price">${escapeHtml(priceLabel)}</span>` : ""}
      </button>
    </div>
  `;
}
