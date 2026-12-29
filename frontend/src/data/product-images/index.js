/**
 * RACEX — Universal Product Image Mapping & Studio Preview Registry
 *
 * Maps every configurator studio hardware / seat option and normalises every
 * catalogue product image into a structured `ProductImage` entry so thumbnails
 * and the click-to-zoom lightbox share one reliable source of truth.
 *
 * @typedef {Object} ProductImage
 * @property {string} productId
 * @property {string} imagePath
 * @property {"existing" | "generated"} imageSource
 * @property {string} altText
 * @property {string} [category]
 */

/** @type {Record<string, ProductImage>} */
export const STUDIO_PRODUCT_IMAGES = {
  // 04 Digital Instrument Cluster
  "cluster-sport-gold": {
    productId: "cluster-sport-gold",
    imagePath: "/assets/images/products/digital-instrument-cluster.jpg",
    imageSource: "existing",
    altText: "12.3-inch curved digital instrument cluster — Sport Tach Gold Telemetry",
    category: "Digital Cluster"
  },
  "cluster-track-red": {
    productId: "cluster-track-red",
    imagePath: "/generated-products/interior/digital-cluster-track-red.png",
    imageSource: "generated",
    altText: "12.3-inch curved digital instrument cluster — Track Red Boost & Lap layout",
    category: "Digital Cluster"
  },
  "cluster-touring-map": {
    productId: "cluster-touring-map",
    imagePath: "/generated-products/interior/digital-cluster-touring-map.png",
    imageSource: "generated",
    altText: "12.3-inch curved digital instrument cluster — Touring Full-Screen Navigation layout",
    category: "Digital Cluster"
  },

  // 05 Digital Rear-View Mirror
  "mirror-rear-stream": {
    productId: "mirror-rear-stream",
    imagePath: "/assets/images/products/digital-rear-mirror.jpg",
    imageSource: "existing",
    altText: "Frameless digital rear-view mirror — Full-HD Rear Stream",
    category: "Rear Mirror"
  },
  "mirror-auto-dim": {
    productId: "mirror-auto-dim",
    imagePath: "/generated-products/interior/digital-mirror-auto-dim.png",
    imageSource: "generated",
    altText: "Frameless electrochromic rear-view mirror — Anti-Glare Auto-Dim",
    category: "Rear Mirror"
  },
  "mirror-split-dual": {
    productId: "mirror-split-dual",
    imagePath: "/generated-products/interior/digital-mirror-split-dual.png",
    imageSource: "generated",
    altText: "Frameless digital rear-view mirror — Split Front + Rear Feed",
    category: "Rear Mirror"
  },

  // 10 Front Dash Camera
  "dashcam-2k-hdr-gps": {
    productId: "dashcam-2k-hdr-gps",
    imagePath: "/assets/images/products/dashcam-70mai-a510.png",
    imageSource: "existing",
    altText: "2K QHD HDR front dash camera with ADAS and GPS",
    category: "Front Dash Cam"
  },
  "dashcam-4k-dual": {
    productId: "dashcam-4k-dual",
    imagePath: "/generated-products/interior/front-dash-cam-4k-dual.png",
    imageSource: "generated",
    altText: "Dual-channel 4K front and interior cabin dash camera",
    category: "Front Dash Cam"
  },
  "dashcam-compact-wifi": {
    productId: "dashcam-compact-wifi",
    imagePath: "/generated-products/interior/front-dash-cam-compact-wifi.png",
    imageSource: "generated",
    altText: "Compact cylindrical stealth Wi-Fi front dash camera",
    category: "Front Dash Cam"
  },

  // 11 Compact Camera
  "compact-rear-1080p": {
    productId: "compact-rear-1080p",
    imagePath: "/assets/images/products/dashcam-70mai-a400.png",
    imageSource: "existing",
    altText: "Compact 1080p night-vision rear camera module",
    category: "Compact Cam"
  },
  "compact-cabin-ir": {
    productId: "compact-cabin-ir",
    imagePath: "/generated-products/interior/compact-cam-cabin-ir.png",
    imageSource: "generated",
    altText: "Compact interior infrared cabin monitoring camera",
    category: "Compact Cam"
  },
  "compact-reverse-ahd": {
    productId: "compact-reverse-ahd",
    imagePath: "/generated-products/interior/compact-cam-reverse-ahd.png",
    imageSource: "generated",
    altText: "Waterproof metal-body AHD wide-angle reverse camera",
    category: "Compact Cam"
  },

  // 12 Seat Covers — missing Royal Navy swatch studio preview
  "seat-royal-navy": {
    productId: "seat-royal-navy",
    imagePath: "/generated-products/interior/seat-cover-royal-navy.png",
    imageSource: "generated",
    altText: "Royal Navy perforated Nappa leather diamond-quilted seat cover",
    category: "Seat Covers"
  }
};

/**
 * Normalises a local or remote product image URL into a safe src path.
 * Preserves absolute http(s)/data URLs and prefixes relative asset paths with `/`.
 * @param {string} rawPath
 * @returns {string}
 */
export function normalizeProductImagePath(rawPath) {
  const s = String(rawPath || "").trim();
  if (!s) return "";
  if (/^(https?:|data:|blob:|\/)/i.test(s)) return s;
  return `/${s.replace(/^\.?\//, "")}`;
}

/**
 * Resolves a catalogue product object into a structured `ProductImage` entry.
 * @param {object} product
 * @param {string} [fallbackCategory]
 * @returns {ProductImage}
 */
export function resolveProductImage(product, fallbackCategory = "") {
  const raw =
    (product && product.image) ||
    (product && Array.isArray(product.images) && product.images[0]) ||
    "";
  const imagePath = normalizeProductImagePath(raw);
  const isGenerated = imagePath.startsWith("/generated-products/");
  return {
    productId: String((product && product.id) || "unknown"),
    imagePath,
    imageSource: isGenerated ? "generated" : "existing",
    altText: String((product && product.name) || fallbackCategory || "RACEX Product"),
    category: String((product && product.category) || fallbackCategory || "")
  };
}
