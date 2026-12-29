/**
 * RACEX — Central Indian-Market Factory Paint Colour Database
 *
 * Each of the 16 supported models has its own verified module organised by
 * manufacturer. Only entries with `verified === true` are exposed to the
 * configurator UI.
 *
 * @typedef {Object} FactoryPaint
 * @property {string} id
 * @property {string} officialName
 * @property {"single-tone" | "dual-tone"} paintType
 * @property {string} bodyColour
 * @property {string} [roofColour]
 * @property {"metallic" | "pearl" | "solid" | "matte"} finish
 * @property {string[]} [variantAvailability]
 * @property {string} imagePath
 * @property {boolean} hasDedicatedImage
 * @property {string} officialSource
 * @property {boolean} verified
 */

import { BALENO_PAINTS } from "./maruti-suzuki/baleno.js";
import { SWIFT_PAINTS } from "./maruti-suzuki/swift.js";
import { BREZZA_PAINTS } from "./maruti-suzuki/brezza.js";
import { DZIRE_PAINTS } from "./maruti-suzuki/dzire.js";
import { GRAND_VITARA_PAINTS } from "./maruti-suzuki/grand-vitara.js";
import { ERTIGA_PAINTS } from "./maruti-suzuki/ertiga.js";

import { CRETA_PAINTS } from "./hyundai/creta.js";
import { VENUE_PAINTS } from "./hyundai/venue.js";

import { INNOVA_HYCROSS_PAINTS } from "./toyota/innova-hycross.js";
import { INNOVA_CRYSTA_PAINTS } from "./toyota/innova-crysta.js";

import { XUV_7XO_PAINTS } from "./mahindra/xuv-7xo.js";
import { XUV_3XO_PAINTS } from "./mahindra/xuv-3xo.js";
import { SCORPIO_N_PAINTS } from "./mahindra/scorpio-n.js";

import { PUNCH_PAINTS } from "./tata/punch.js";
import { NEXON_PAINTS } from "./tata/nexon.js";
import { SIERRA_PAINTS } from "./tata/sierra.js";

export const SUPPORTED_BRANDS = [
  "All",
  "Maruti Suzuki",
  "Hyundai",
  "Toyota",
  "Mahindra",
  "Tata Motors"
];

export const LEGACY_MODEL_ID_MAP = {
  "xuv-300": "xuv-3xo",
  xuv700: "xuv-7xo",
  crysta: "innova-crysta",
  grandvitara: "grand-vitara"
};

/** @type {Record<string, FactoryPaint[]>} */
export const FACTORY_COLOURS_BY_MODEL = {
  baleno: BALENO_PAINTS,
  swift: SWIFT_PAINTS,
  brezza: BREZZA_PAINTS,
  dzire: DZIRE_PAINTS,
  "grand-vitara": GRAND_VITARA_PAINTS,
  ertiga: ERTIGA_PAINTS,

  creta: CRETA_PAINTS,
  venue: VENUE_PAINTS,

  "innova-hycross": INNOVA_HYCROSS_PAINTS,
  "innova-crysta": INNOVA_CRYSTA_PAINTS,

  "xuv-7xo": XUV_7XO_PAINTS,
  "xuv-3xo": XUV_3XO_PAINTS,
  "scorpio-n": SCORPIO_N_PAINTS,

  punch: PUNCH_PAINTS,
  nexon: NEXON_PAINTS,
  sierra: SIERRA_PAINTS
};

/**
 * Returns only verified official Indian-market factory paint options for a given model ID.
 * @param {string} modelId
 * @returns {FactoryPaint[]}
 */
export function getVerifiedFactoryPaints(modelId) {
  const canonicalId = LEGACY_MODEL_ID_MAP[modelId] || modelId;
  const list = FACTORY_COLOURS_BY_MODEL[canonicalId];
  if (!Array.isArray(list)) return [];
  return list.filter((entry) => entry && entry.verified === true);
}

/**
 * Lists every verified colour entry that does not yet have a dedicated OEM studio image file.
 * @returns {Array<{ modelId: string, paintId: string, officialName: string, paintType: string, imagePath: string }>}
 */
export function getMissingDedicatedImageReport() {
  const missing = [];
  for (const [modelId, list] of Object.entries(FACTORY_COLOURS_BY_MODEL)) {
    for (const entry of list) {
      if (entry.verified === true && entry.hasDedicatedImage !== true) {
        missing.push({
          modelId,
          paintId: entry.id,
          officialName: entry.officialName,
          paintType: entry.paintType,
          imagePath: entry.imagePath
        });
      }
    }
  }
  return missing;
}
