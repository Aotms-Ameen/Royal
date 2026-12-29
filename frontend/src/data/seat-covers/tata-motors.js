/**
 * RACEX — Model-Specific Seat Cover Catalogue Database: Tata Motors
 * Source: Uploaded RACEX Tata Motors Seat Covers catalogue sheet.
 * Every label preserves exact catalogue spelling, capitalisation, and punctuation.
 */

import {
  solidZones,
  bolsterCenterZones,
  sportWingZones,
  nexonChestZones,
  twoTierBolsterZones
} from "./zonePatterns.js";

const make = (modelId, slug, label, primaryColour, secondaryColour, seatHex, accentHex, defaultStitchHex, zones) => ({
  id: `${modelId}-${slug}`,
  label,
  primaryColour,
  secondaryColour,
  imagePath: `/seat-covers/tata-motors/${modelId}/${slug}.webp`,
  material3d: { seatHex, accentHex, defaultStitchHex, zones },
  modelId,
  manufacturer: "Tata Motors"
});

export const TATA_SEAT_COVERS = {
  punch: [
    make("punch", "beige-black", "Beige & Black", "#d8c49e", "#1b1d22", "#d2bc94", "#191b20", "#d8c49e",
      twoTierBolsterZones("#d8c49e", "#191b20", { splitY: 0.78 })),
    make("punch", "all-black", "All Black", "#191b20", null, "#191b20", "#14161a", "#454a54",
      solidZones("#191b20")),
    make("punch", "grey-black", "Grey & Black", "#8c9199", "#1b1d22", "#868b93", "#191b20", "#a8aeb8",
      twoTierBolsterZones("#8c9199", "#191b20", { splitY: 0.78 })),
    make("punch", "brown-beige", "Brown & Beige", "#6b3822", "#dfd0b2", "#d8c8a8", "#6b3822", "#8a5234",
      bolsterCenterZones("#dfd0b2", "#6b3822", { headrestFront: "#6b3822", shoulderUpper: "#6b3822", shoulderCrown: "#6b3822" })),
    make("punch", "red-black", "Red & Black", "#c41e28", "#1b1d22", "#b81d26", "#191b20", "#dc2e38",
      twoTierBolsterZones("#c41e28", "#191b20", { splitY: 0.78 })),
    make("punch", "blue-black", "Blue & Black", "#1b5cc0", "#1b1d22", "#1c58b6", "#191b20", "#3a7de0",
      twoTierBolsterZones("#1b5cc0", "#191b20", { splitY: 0.78 })),
    make("punch", "wine-red-cream", "Wine Red & Cream", "#6e1a28", "#e2d4b8", "#dcd0b2", "#6e1a28", "#8e2436",
      bolsterCenterZones("#e2d4b8", "#6e1a28", { headrestFront: "#6e1a28", shoulderUpper: "#6e1a28", shoulderCrown: "#6e1a28" })),
    make("punch", "cream-grey", "Cream & Grey", "#e2d4b8", "#5e646e", "#5b616b", "#ddd0b4", "#e2d4b8",
      bolsterCenterZones("#5e646e", "#e2d4b8", { headrestFront: "#e2d4b8", shoulderUpper: "#e2d4b8", shoulderCrown: "#e2d4b8" }))
  ],

  nexon: [
    make("nexon", "tan-grey", "Tan & Grey", "#b56426", "#b8bcc4", "#b06124", "#b4b8c0", "#cf7b3c",
      nexonChestZones("#b56426", "#b8bcc4", { headrestCol: "#b8bcc4" })),
    make("nexon", "black-grey", "Black & Grey", "#24272e", "#b8bcc4", "#24272e", "#b4b8c0", "#686e78",
      nexonChestZones("#24272e", "#b8bcc4", { headrestCol: "#b8bcc4" })),
    make("nexon", "grey-grey", "Grey & Grey", "#6e737b", "#b8bcc4", "#6e737b", "#b4b8c0", "#9aa0a8",
      nexonChestZones("#6e737b", "#b8bcc4", { headrestCol: "#b8bcc4" })),
    make("nexon", "brown-grey", "Brown & Grey", "#7c4728", "#b8bcc4", "#7c4728", "#b4b8c0", "#a4643c",
      nexonChestZones("#7c4728", "#b8bcc4", { headrestCol: "#7c4728" })),
    make("nexon", "red-grey", "Red & Grey", "#c41e28", "#b8bcc4", "#b81d26", "#b4b8c0", "#dc2e38",
      nexonChestZones("#c41e28", "#b8bcc4", { headrestCol: "#c41e28" })),
    make("nexon", "blue-grey", "Blue & Grey", "#1b5cc0", "#b8bcc4", "#1c58b6", "#b4b8c0", "#3a7de0",
      nexonChestZones("#1b5cc0", "#b8bcc4", { headrestCol: "#1b5cc0" })),
    make("nexon", "wine-red-grey", "Wine Red & Grey", "#781828", "#b8bcc4", "#781828", "#b4b8c0", "#9e2438",
      nexonChestZones("#781828", "#b8bcc4", { headrestCol: "#781828" })),
    make("nexon", "cream-grey", "Cream & Grey", "#e2cca8", "#b8bcc4", "#dcc49f", "#b4b8c0", "#e2cca8",
      nexonChestZones("#e2cca8", "#b8bcc4", { headrestCol: "#e2cca8" }))
  ],

  sierra: [
    make("sierra", "ivory-black", "Ivory & Black", "#e0d4bc", "#1b1d22", "#d8ccb2", "#191b20", "#e0d4bc",
      bolsterCenterZones("#e0d4bc", "#191b20")),
    make("sierra", "tan-brown-black", "Tan Brown & Black", "#9c5626", "#1b1d22", "#965224", "#191b20", "#c2743c",
      bolsterCenterZones("#9c5626", "#191b20")),
    make("sierra", "maroon-black", "Maroon & Black", "#6e1a28", "#1b1d22", "#681926", "#191b20", "#942436",
      bolsterCenterZones("#6e1a28", "#191b20")),
    make("sierra", "navy-blue-grey", "Navy Blue & Grey", "#1d3150", "#b0b4bc", "#1d3150", "#a6aab2", "#355587",
      twoTierBolsterZones("#b0b4bc", "#1d3150", { splitY: 0.68 })),
    make("sierra", "dark-grey-light-grey", "Dark Grey & Light Grey", "#2c3038", "#a4a9b2", "#9aa0a8", "#282c34", "#c0c6d0",
      twoTierBolsterZones("#a4a9b2", "#2c3038", { splitY: 0.68 })),
    make("sierra", "black-red", "Black & Red", "#1a1c21", "#be1e26", "#8c1a20", "#181a1f", "#d41c2c",
      sportWingZones("#1a1c21", "#be1e26")),
    make("sierra", "beige-coffee-brown", "Beige & Coffee Brown", "#d8c6a6", "#4f3222", "#d0bc9b", "#4f3222", "#7c523a",
      twoTierBolsterZones("#d8c6a6", "#4f3222", { splitY: 0.68, headrestFront: "#d8c6a6" })),
    make("sierra", "black-orange", "Black & Orange", "#1a1c21", "#e06818", "#cc5e16", "#181a1f", "#f07c2e",
      sportWingZones("#1a1c21", "#e06818"))
  ]
};
