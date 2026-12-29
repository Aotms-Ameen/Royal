/**
 * RACEX — Central Model-Specific Seat Cover Colour Database
 *
 * Maps each of the 16 supported models strictly to its own catalogue seat-cover
 * options. Never exposes a shared generic palette across models.
 *
 * @typedef {Object} SeatCoverOption
 * @property {string} id
 * @property {string} label
 * @property {string} primaryColour
 * @property {string | null} secondaryColour
 * @property {string} imagePath
 * @property {{ seatHex: string, accentHex: string, defaultStitchHex: string }} material3d
 * @property {string} modelId
 * @property {string} manufacturer
 */

import { LEGACY_MODEL_ID_MAP } from "../factory-colours/index.js";
import { MARUTI_SEAT_COVERS } from "./maruti-suzuki.js";
import { HYUNDAI_SEAT_COVERS } from "./hyundai.js";
import { TOYOTA_SEAT_COVERS } from "./toyota.js";
import { MAHINDRA_SEAT_COVERS } from "./mahindra.js";
import { TATA_SEAT_COVERS } from "./tata-motors.js";

/** @type {Record<string, SeatCoverOption[]>} */
export const SEAT_COVERS_BY_MODEL = {
  ...MARUTI_SEAT_COVERS,
  ...HYUNDAI_SEAT_COVERS,
  ...TOYOTA_SEAT_COVERS,
  ...MAHINDRA_SEAT_COVERS,
  ...TATA_SEAT_COVERS
};

/**
 * Returns ONLY the catalogue seat-cover options belonging to `modelId`.
 * @param {string} modelId
 * @returns {SeatCoverOption[]}
 */
export function getSeatCoversForModel(modelId) {
  const canonicalId = LEGACY_MODEL_ID_MAP[modelId] || modelId;
  const list = SEAT_COVERS_BY_MODEL[canonicalId];
  return Array.isArray(list) ? list : [];
}

/**
 * Returns the requested seat-cover option if and only if it belongs to `modelId`,
 * otherwise resets to that model's first verified option.
 * @param {string} modelId
 * @param {string | null | undefined} seatColorId
 * @returns {SeatCoverOption | null}
 */
export function getSeatCoverById(modelId, seatColorId) {
  const list = getSeatCoversForModel(modelId);
  if (list.length === 0) return null;
  if (seatColorId) {
    const match = list.find((opt) => opt.id === seatColorId);
    if (match) return match;
  }
  return list[0];
}
