/**
 * Official Indian-Market Factory Paint Colours — Mahindra Scorpio N
 * Source: https://auto.mahindra.com/suv/scorpio-n
 * Last verified: December 2026
 */

const OFFICIAL_SOURCE = "https://auto.mahindra.com/suv/scorpio-n";

/** @type {import('../index.js').FactoryPaint[]} */
export const SCORPIO_N_PAINTS = [
  {
    id: "stealth-black",
    officialName: "Stealth Black",
    paintType: "single-tone",
    bodyColour: "#121418",
    finish: "metallic",
    variantAvailability: ["Z2", "Z4", "Z6", "Z8", "Z8L"],
    imagePath: "/car-colors/mahindra/scorpio-n/stealth-black.webp",
    hasDedicatedImage: true,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "everest-white",
    officialName: "Everest White",
    paintType: "single-tone",
    bodyColour: "#eef0f2",
    finish: "solid",
    variantAvailability: ["Z2", "Z4", "Z6", "Z8", "Z8L"],
    imagePath: "/car-colors/mahindra/scorpio-n/everest-white.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "deep-forest",
    officialName: "Deep Forest",
    paintType: "single-tone",
    bodyColour: "#244430",
    finish: "metallic",
    variantAvailability: ["Z6", "Z8", "Z8L"],
    imagePath: "/car-colors/mahindra/scorpio-n/deep-forest.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "galaxy-grey",
    officialName: "Galaxy Grey",
    paintType: "single-tone",
    bodyColour: "#5a5e66",
    finish: "metallic",
    variantAvailability: ["Z6", "Z8", "Z8L"],
    imagePath: "/car-colors/mahindra/scorpio-n/galaxy-grey.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "oceanic",
    officialName: "Oceanic",
    paintType: "single-tone",
    bodyColour: "#1d4f8a",
    finish: "metallic",
    variantAvailability: ["Z6", "Z8", "Z8L"],
    imagePath: "/car-colors/mahindra/scorpio-n/oceanic.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  }
];
