/**
 * RACEX — Model-Specific Seat Cover Catalogue Database: Mahindra
 * Source: Uploaded RACEX Mahindra Seat Covers catalogue sheet.
 * Every label preserves exact catalogue spelling, capitalisation, and punctuation.
 */

import {
  solidZones,
  bolsterCenterZones,
  sportWingZones,
  upperYokeZones
} from "./zonePatterns.js";

const make = (modelId, slug, label, primaryColour, secondaryColour, seatHex, accentHex, defaultStitchHex, zones) => ({
  id: `${modelId}-${slug}`,
  label,
  primaryColour,
  secondaryColour,
  imagePath: `/seat-covers/mahindra/${modelId}/${slug}.webp`,
  material3d: { seatHex, accentHex, defaultStitchHex, zones },
  modelId,
  manufacturer: "Mahindra"
});

export const MAHINDRA_SEAT_COVERS = {
  "xuv-7xo": [
    make("xuv-7xo", "beige-tan", "Beige & Tan", "#dfd0b4", "#b06526", "#dac8a8", "#b06526", "#c47838",
      upperYokeZones("#dfd0b4", "#b06526", { splitY: 0.72, headrestFront: "#b06526", headrestSide: "#dfd0b4" })),
    make("xuv-7xo", "grey-black", "Grey & Black", "#8a9099", "#191b20", "#858b94", "#181a1f", "#a8aeb8",
      upperYokeZones("#9ea4ae", "#191b20", { splitY: 0.72, headrestFront: "#191b20", headrestSide: "#191b20", outerBack: "#191b20" })),
    make("xuv-7xo", "black-red", "Black & Red", "#1a1c21", "#b61d24", "#8c1b22", "#181a1f", "#d41c2c",
      upperYokeZones("#1a1c21", "#b61d24", { splitY: 0.72, headrestFront: "#b61d24", headrestSide: "#1a1c21", outerBack: "#1a1c21" })),
    make("xuv-7xo", "beige-brown", "Beige & Brown", "#dfd0b4", "#5c3b27", "#d8c6a6", "#5c3b27", "#8a5c3e",
      upperYokeZones("#dfd0b4", "#5c3b27", { splitY: 0.72, headrestFront: "#5c3b27", headrestSide: "#dfd0b4" })),
    make("xuv-7xo", "all-black", "All Black", "#191b20", null, "#191b20", "#14161a", "#454a54",
      solidZones("#191b20")),
    make("xuv-7xo", "navy-blue-beige", "Navy Blue & Beige", "#1d3152", "#ddd0b6", "#1d3152", "#d8cab0", "#ddd0b6",
      upperYokeZones("#1d3152", "#ddd0b6", { splitY: 0.72, headrestFront: "#1d3152", headrestSide: "#1d3152", shoulderCrown: "#1d3152", outerBack: "#1d3152" }))
  ],

  "xuv-3xo": [
    make("xuv-3xo", "ivory-beige", "Ivory Beige", "#e2d7be", null, "#e2d7be", "#c7b99a", "#f0e8d4",
      solidZones("#e2d7be")),
    make("xuv-3xo", "black-tan", "Black & Tan", "#1b1d22", "#b97b38", "#b27534", "#191b20", "#d4924c",
      bolsterCenterZones("#b97b38", "#1b1d22", { headrestFront: "#1b1d22", headrestSide: "#b97b38", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" })),
    make("xuv-3xo", "black-red", "Black & Red", "#1b1d22", "#c01e26", "#a21c24", "#181a1f", "#d41c2c",
      sportWingZones("#1b1d22", "#c01e26")),
    make("xuv-3xo", "chocolate-brown", "Chocolate Brown", "#4e3326", null, "#4e3326", "#39241b", "#754f3c",
      solidZones("#4e3326")),
    make("xuv-3xo", "black-blue", "Black & Blue", "#1b1d22", "#1e56a8", "#205096", "#181a1f", "#3474d0",
      sportWingZones("#1b1d22", "#1e56a8")),
    make("xuv-3xo", "grey-black", "Grey & Black", "#7c818a", "#1b1d22", "#787d86", "#191b20", "#9ea4ae",
      bolsterCenterZones("#7c818a", "#1b1d22"))
  ],

  "scorpio-n": [
    make("scorpio-n", "chocolate-brown", "Chocolate Brown", "#5c3826", null, "#5c3826", "#42271a", "#825238",
      solidZones("#5c3826")),
    make("scorpio-n", "all-black", "All Black", "#191b20", null, "#191b20", "#14161a", "#454a54",
      solidZones("#191b20")),
    make("scorpio-n", "black-red", "Black & Red", "#1a1c21", "#be1d26", "#9a1c24", "#181a1f", "#d41c2c",
      sportWingZones("#1a1c21", "#be1d26", { headrestFront: "#be1d26" })),
    make("scorpio-n", "beige-brown", "Beige & Brown", "#d9c5a0", "#593b28", "#d2bc95", "#593b28", "#8b6344",
      bolsterCenterZones("#d9c5a0", "#593b28")),
    make("scorpio-n", "black-blue", "Black & Blue", "#1a1c21", "#1e56a8", "#205096", "#181a1f", "#3474d0",
      sportWingZones("#1a1c21", "#1e56a8", { headrestFront: "#1e56a8" })),
    make("scorpio-n", "grey-black", "Grey & Black", "#7c818a", "#1a1c21", "#787d86", "#181a1f", "#9ea4ae",
      bolsterCenterZones("#7c818a", "#1a1c21"))
  ]
};
