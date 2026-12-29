/**
 * RACEX — Universal Click-to-Zoom Product Image Lightbox
 * Singleton overlay mounted once on document.body with FLIP zoom-in / zoom-out
 * transitions, backdrop dim, ESC/outside/button close, scroll preservation, and
 * subtle provenance label for generated illustrative studio previews.
 */

import { PRODUCT_FALLBACK_SVG_URI } from "./ProductImageFallback.js";

const LIGHTBOX_ID = "racex-img-lightbox";

let lightboxEl = null;
let imgEl = null;
let titleEl = null;
let subEl = null;
let sourceBadgeEl = null;
let closeBtnEl = null;
let stageEl = null;

let activeTriggerEl = null;
let prevOverflow = "";
let prevPaddingRight = "";
let isOpen = false;
let closeTimer = null;

function ensureLightboxDom() {
  if (lightboxEl && document.body.contains(lightboxEl)) return lightboxEl;

  lightboxEl = document.createElement("div");
  lightboxEl.id = LIGHTBOX_ID;
  lightboxEl.className = "racex-lightbox";
  lightboxEl.setAttribute("role", "dialog");
  lightboxEl.setAttribute("aria-modal", "true");
  lightboxEl.setAttribute("aria-label", "Product image preview");
  lightboxEl.hidden = true;

  lightboxEl.innerHTML = `
    <div class="racex-lightbox-backdrop" data-lightbox-close="1"></div>
    <button type="button" class="racex-lightbox-close" id="racex-lightbox-close" aria-label="Close image preview" title="Close (Esc)">&times;</button>
    <div class="racex-lightbox-stage" id="racex-lightbox-stage">
      <div class="racex-lightbox-frame">
        <img id="racex-lightbox-img" class="racex-lightbox-img" alt="" draggable="false" />
      </div>
      <div class="racex-lightbox-caption" id="racex-lightbox-caption">
        <div class="racex-lightbox-title" id="racex-lightbox-title"></div>
        <div class="racex-lightbox-meta">
          <span class="racex-lightbox-sub" id="racex-lightbox-sub"></span>
          <span class="racex-lightbox-source-badge" id="racex-lightbox-source-badge" hidden>Illustrative Studio Preview</span>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(lightboxEl);

  imgEl = lightboxEl.querySelector("#racex-lightbox-img");
  titleEl = lightboxEl.querySelector("#racex-lightbox-title");
  subEl = lightboxEl.querySelector("#racex-lightbox-sub");
  sourceBadgeEl = lightboxEl.querySelector("#racex-lightbox-source-badge");
  closeBtnEl = lightboxEl.querySelector("#racex-lightbox-close");
  stageEl = lightboxEl.querySelector("#racex-lightbox-stage");

  imgEl.addEventListener("error", () => {
    if (imgEl.dataset.fallbackApplied === "1") return;
    imgEl.dataset.fallbackApplied = "1";
    imgEl.src = PRODUCT_FALLBACK_SVG_URI;
  });

  closeBtnEl.addEventListener("click", (e) => {
    e.stopPropagation();
    closeProductLightbox();
  });

  lightboxEl.addEventListener("click", (e) => {
    if (e.target.closest(".racex-lightbox-frame") || e.target.closest(".racex-lightbox-caption")) {
      return;
    }
    closeProductLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (isOpen && e.key === "Escape") {
      e.preventDefault();
      closeProductLightbox();
    }
  });

  return lightboxEl;
}

function lockPageScroll() {
  const scrollBarW = window.innerWidth - document.documentElement.clientWidth;
  prevOverflow = document.body.style.overflow;
  prevPaddingRight = document.body.style.paddingRight;
  document.body.style.overflow = "hidden";
  if (scrollBarW > 0) {
    document.body.style.paddingRight = `${scrollBarW}px`;
  }
}

function unlockPageScroll() {
  document.body.style.overflow = prevOverflow;
  document.body.style.paddingRight = prevPaddingRight;
}

function computeFlipTransform(originEl) {
  if (!originEl || typeof originEl.getBoundingClientRect !== "function" || !stageEl) {
    return "scale(0.86)";
  }
  const from = originEl.getBoundingClientRect();
  if (from.width <= 0 || from.height <= 0) return "scale(0.86)";
  const to = stageEl.getBoundingClientRect();
  if (to.width <= 0 || to.height <= 0) return "scale(0.86)";
  const dx = from.left + from.width * 0.5 - (to.left + to.width * 0.5);
  const dy = from.top + from.height * 0.5 - (to.top + to.height * 0.5);
  const scale = Math.max(0.12, Math.min(0.9, Math.min(from.width / to.width, from.height / to.height)));
  return `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
}

/**
 * Opens the expanded product image preview without altering selection or scroll position.
 * @param {Object} opts
 * @param {string} opts.src
 * @param {string} [opts.alt]
 * @param {string} [opts.title]
 * @param {string} [opts.subtitle]
 * @param {"existing" | "generated"} [opts.imageSource]
 * @param {HTMLElement | null} [opts.triggerEl]
 */
export function openProductLightbox({ src, alt = "", title = "", subtitle = "", imageSource = "existing", triggerEl = null }) {
  ensureLightboxDom();
  if (closeTimer) {
    window.clearTimeout(closeTimer);
    closeTimer = null;
  }

  activeTriggerEl = triggerEl || null;
  const safeSrc = src || PRODUCT_FALLBACK_SVG_URI;

  imgEl.dataset.fallbackApplied = "0";
  imgEl.src = safeSrc;
  imgEl.alt = alt || title || "Product preview";

  if (titleEl) {
    titleEl.textContent = title || alt || "";
    titleEl.hidden = !titleEl.textContent;
  }
  if (subEl) {
    subEl.textContent = subtitle || "";
    subEl.hidden = !subEl.textContent;
  }
  if (sourceBadgeEl) {
    sourceBadgeEl.hidden = imageSource !== "generated";
  }

  if (!isOpen) lockPageScroll();
  isOpen = true;
  lightboxEl.hidden = false;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    stageEl.style.transition = "none";
    stageEl.style.transform = "translate3d(0, 0, 0) scale(1)";
    lightboxEl.classList.add("is-open");
  } else {
    stageEl.style.transition = "none";
    stageEl.style.transform = computeFlipTransform(activeTriggerEl);
    lightboxEl.classList.remove("is-open");
    // Force layout before animating into the centered large state
    void stageEl.offsetWidth;
    stageEl.style.transition = "";
    lightboxEl.classList.add("is-open");
    stageEl.style.transform = "translate3d(0, 0, 0) scale(1)";
  }

  if (closeBtnEl) {
    window.requestAnimationFrame(() => {
      closeBtnEl.focus({ preventScroll: true });
    });
  }
}

/**
 * Smoothly closes the lightbox, returning visually toward the thumbnail and preserving scroll position.
 */
export function closeProductLightbox() {
  if (!lightboxEl || !isOpen) return;
  isOpen = false;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const triggerToFocus = activeTriggerEl;

  if (reduced) {
    lightboxEl.classList.remove("is-open");
    lightboxEl.hidden = true;
    unlockPageScroll();
    if (triggerToFocus && typeof triggerToFocus.focus === "function") {
      triggerToFocus.focus({ preventScroll: true });
    }
    activeTriggerEl = null;
    return;
  }

  stageEl.style.transform = computeFlipTransform(activeTriggerEl);
  lightboxEl.classList.remove("is-open");

  closeTimer = window.setTimeout(() => {
    closeTimer = null;
    if (!isOpen && lightboxEl) {
      lightboxEl.hidden = true;
      stageEl.style.transform = "";
      unlockPageScroll();
      if (triggerToFocus && document.contains(triggerToFocus) && typeof triggerToFocus.focus === "function") {
        triggerToFocus.focus({ preventScroll: true });
      }
      activeTriggerEl = null;
    }
  }, 280);
}

// Expose singleton bridge for public/app/main.js Shop & General Product cards
if (typeof window !== "undefined") {
  window.RACEX_LIGHTBOX = {
    open: openProductLightbox,
    close: closeProductLightbox
  };
}
