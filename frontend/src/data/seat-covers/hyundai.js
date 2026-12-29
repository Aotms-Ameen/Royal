/**
 * RACEX — Model-Specific Seat Cover Catalogue Database: Hyundai
 * Source: Uploaded RACEX Hyundai Seat Covers catalogue sheet.
 * NOTE: Obscured Venue options are intentionally omitted until verified against the original catalogue.
 */

import {
  solidZones,
  wideCenterBolsterZones,
  venueYokeZones
} from "./zonePatterns.js";

const make = (modelId, slug, label, primaryColour, secondaryColour, seatHex, accentHex, defaultStitchHex, zones) => ({
  id: `${modelId}-${slug}`,
  label,
  primaryColour,
  secondaryColour,
  imagePath: `/seat-covers/hyundai/${modelId}/${slug}.webp`,
  material3d: { seatHex, accentHex, defaultStitchHex, zones },
  modelId,
  manufacturer: "Hyundai"
});

export const HYUNDAI_SEAT_COVERS = {
  creta: [
    make("creta", "beige-black", "Beige & Black", "#d8c6a4", "#1b1d22", "#d2bf9b", "#1a1c21", "#d8c6a4",
      wideCenterBolsterZones("#d8c6a4", "#1b1d22")),
    make("creta", "all-black", "All Black", "#191b20", null, "#191b20", "#14161a", "#454a54",
      solidZones("#191b20")),
    make("creta", "grey-black", "Grey & Black", "#8c9199", "#1b1d22", "#868b93", "#1a1c21", "#a8aeb8",
      wideCenterBolsterZones("#8c9199", "#1b1d22")),
    make("creta", "brown-black", "Brown & Black", "#b66026", "#1b1d22", "#ac5b24", "#1a1c21", "#cf7b3c",
      wideCenterBolsterZones("#b66026", "#1b1d22")),
    make("creta", "red-black", "Red & Black", "#cc1e28", "#1b1d22", "#c01d26", "#1a1c21", "#e0303a",
      wideCenterBolsterZones("#cc1e28", "#1b1d22")),
    make("creta", "blue-black", "Blue & Black", "#1c60c4", "#1b1d22", "#1c5cb8", "#1a1c21", "#3a7de0",
      wideCenterBolsterZones("#1c60c4", "#1b1d22")),
    make("creta", "wine-red", "Wine Red", "#781828", null, "#781828", "#5c121e", "#9e2438",
      solidZones("#781828")),
    make("creta", "cream-black", "Cream & Black", "#e2d7be", "#1b1d22", "#dcd0b4", "#1a1c21", "#e2d7be",
      wideCenterBolsterZones("#e2d7be", "#1b1d22"))
  ],

  // Remaining Venue catalogue labels were obscured in the uploaded screenshot and intentionally omitted.
  venue: [
    make("venue", "beige-black", "Beige & Black", "#d8c5a2", "#1b1d22", "#d2be98", "#1a1c21", "#d8c5a2",
      venueYokeZones("#d8c5a2", "#1b1d22")),
    make("venue", "all-black", "All Black", "#191b20", null, "#191b20", "#14161a", "#454a54",
      solidZones("#191b20")),
    make("venue", "grey-black", "Grey & Black", "#8c9199", "#1b1d22", "#868b93", "#1a1c21", "#a8aeb8",
      venueYokeZones("#8c9199", "#1b1d22")),
    make("venue", "brown-black", "Brown & Black", "#b66026", "#1b1d22", "#ac5b24", "#1a1c21", "#cf7b3c",
      venueYokeZones("#b66026", "#1b1d22")),
    make("venue", "red-black", "Red & Black", "#cc1e28", "#1b1d22", "#c01d26", "#1a1c21", "#e0303a",
      venueYokeZones("#cc1e28", "#1b1d22")),
    make("venue", "blue-black", "Blue & Black", "#1c60c4", "#1b1d22", "#1c5cb8", "#1a1c21", "#3a7de0",
      venueYokeZones("#1c60c4", "#1b1d22"))
  ]
};
