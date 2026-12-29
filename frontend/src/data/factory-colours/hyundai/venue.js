/**
 * Official Indian-Market Factory Paint Colours — Hyundai Venue
 * Source: https://www.hyundai.com/in/en/find-a-car/venue/highlights
 * Last verified: December 2026
 */

const OFFICIAL_SOURCE = "https://www.hyundai.com/in/en/find-a-car/venue/highlights";

/** @type {import('../index.js').FactoryPaint[]} */
export const VENUE_PAINTS = [
  {
    id: "mystic-sapphire",
    officialName: "Mystic Sapphire",
    paintType: "single-tone",
    bodyColour: "#162b56",
    finish: "pearl",
    imagePath: "/car-colors/hyundai/venue/mystic-sapphire.webp",
    hasDedicatedImage: true,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "atlas-white",
    officialName: "Atlas White",
    paintType: "single-tone",
    bodyColour: "#eef0f2",
    finish: "solid",
    imagePath: "/car-colors/hyundai/venue/atlas-white.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "titan-grey",
    officialName: "Titan Grey",
    paintType: "single-tone",
    bodyColour: "#4e535c",
    finish: "metallic",
    imagePath: "/car-colors/hyundai/venue/titan-grey.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "abyss-black",
    officialName: "Abyss Black",
    paintType: "single-tone",
    bodyColour: "#121418",
    finish: "pearl",
    imagePath: "/car-colors/hyundai/venue/abyss-black.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "dragon-red",
    officialName: "Dragon Red",
    paintType: "single-tone",
    bodyColour: "#a81c26",
    finish: "metallic",
    imagePath: "/car-colors/hyundai/venue/dragon-red.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "hazel-blue",
    officialName: "Hazel Blue",
    paintType: "single-tone",
    bodyColour: "#3f5e7a",
    finish: "metallic",
    imagePath: "/car-colors/hyundai/venue/hazel-blue.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "atlas-white-abyss-black-roof",
    officialName: "Atlas White with Abyss Black Roof",
    paintType: "dual-tone",
    bodyColour: "#eef0f2",
    roofColour: "#121418",
    finish: "solid",
    variantAvailability: ["SX", "SX(O)"],
    imagePath: "/car-colors/hyundai/venue/atlas-white-abyss-black-roof.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "hazel-blue-abyss-black-roof",
    officialName: "Hazel Blue with Abyss Black Roof",
    paintType: "dual-tone",
    bodyColour: "#3f5e7a",
    roofColour: "#121418",
    finish: "metallic",
    variantAvailability: ["SX", "SX(O)"],
    imagePath: "/car-colors/hyundai/venue/hazel-blue-abyss-black-roof.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  },
  {
    id: "dragon-red-abyss-black-roof",
    officialName: "Dragon Red with Abyss Black Roof",
    paintType: "dual-tone",
    bodyColour: "#a81c26",
    roofColour: "#121418",
    finish: "metallic",
    variantAvailability: ["SX", "SX(O)"],
    imagePath: "/car-colors/hyundai/venue/dragon-red-abyss-black-roof.webp",
    hasDedicatedImage: false,
    officialSource: OFFICIAL_SOURCE,
    verified: true
  }
];
