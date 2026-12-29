/**
 * RACEX — Model-Specific Seat Cover Catalogue Database: Maruti Suzuki
 * Source: Uploaded RACEX Maruti Suzuki Seat Covers catalogue sheet.
 * Every label preserves exact catalogue spelling, capitalisation, and punctuation.
 */

import {
  solidZones,
  bolsterCenterZones,
  wideCenterBolsterZones,
  sportWingZones,
  twoTierBolsterZones
} from "./zonePatterns.js";

const make = (modelId, slug, label, primaryColour, secondaryColour, seatHex, accentHex, defaultStitchHex, zones) => ({
  id: `${modelId}-${slug}`,
  label,
  primaryColour,
  secondaryColour,
  imagePath: `/seat-covers/maruti-suzuki/${modelId}/${slug}.webp`,
  material3d: { seatHex, accentHex, defaultStitchHex, zones },
  modelId,
  manufacturer: "Maruti Suzuki"
});

export const MARUTI_SEAT_COVERS = {
  baleno: [
    make("baleno", "beige-black", "Beige - Black", "#d8c7a3", "#1b1d22", "#d2bf97", "#1a1c21", "#d8c7a3",
      twoTierBolsterZones("#d8c7a3", "#1b1d22", { splitY: 0.74 })),
    make("baleno", "black-grey", "Black - Grey", "#1b1d22", "#7c818a", "#5f646d", "#181a1f", "#9ca2ac",
      sportWingZones("#1b1d22", "#7c818a")),
    make("baleno", "black-red", "Black - Red", "#1b1d22", "#b81d26", "#9f1d24", "#181a1f", "#d41c2c",
      sportWingZones("#1b1d22", "#b81d26")),
    make("baleno", "black-blue", "Black - Blue", "#1b1d22", "#1e56a8", "#20539e", "#181a1f", "#2f6fd0",
      sportWingZones("#1b1d22", "#1e56a8")),
    make("baleno", "brown-beige", "Brown - Beige", "#6b3e26", "#d8c5a2", "#6b3e26", "#cbb58f", "#d8c5a2",
      twoTierBolsterZones("#d8c5a2", "#6b3e26", { splitY: 0.74 })),
    make("baleno", "tan-black", "Tan - Black", "#b46a32", "#1b1d22", "#ad6530", "#1a1c21", "#cf8348",
      twoTierBolsterZones("#b46a32", "#1b1d22", { splitY: 0.74 })),
    make("baleno", "grey-black", "Grey - Black", "#7f848c", "#1b1d22", "#7d828a", "#1a1c21", "#a2a8b2",
      twoTierBolsterZones("#7f848c", "#1b1d22", { splitY: 0.74, headrestFront: "#7f848c" })),
    make("baleno", "all-black", "All Black", "#191b20", null, "#191b20", "#15171b", "#454a54",
      solidZones("#191b20"))
  ],

  swift: [
    make("swift", "cognac-tan", "Cognac Tan", "#b45e28", null, "#b45e28", "#8f491e", "#d68248",
      solidZones("#b45e28")),
    make("swift", "black-red", "Black & Red", "#1b1d22", "#b61d24", "#32191d", "#181a1f", "#d41c2c",
      sportWingZones("#1b1d22", "#b61d24")),
    make("swift", "beige-brown", "Beige & Brown", "#d9c8a8", "#5b3b28", "#d2bf9c", "#5b3b28", "#8b6344",
      wideCenterBolsterZones("#d9c8a8", "#5b3b28")),
    make("swift", "black-grey", "Black & Grey", "#1b1d22", "#767c85", "#4c515a", "#181a1f", "#9ca2ac",
      sportWingZones("#1b1d22", "#8a9099")),
    make("swift", "navy-ivory", "Navy & Ivory", "#1e2e4a", "#e4dcc9", "#1e2e4a", "#ddd3be", "#e4dcc9",
      sportWingZones("#1e2e4a", "#e4dcc9")),
    make("swift", "maroon-black", "Maroon & Black", "#6e1b26", "#1a1c21", "#6e1b26", "#181a1f", "#992634",
      wideCenterBolsterZones("#6e1b26", "#1a1c21"))
  ],

  brezza: [
    make("brezza", "black-grey", "Black - Grey", "#1b1d22", "#7a7f88", "#585d66", "#181a1f", "#9ca2ac",
      bolsterCenterZones("#7a7f88", "#1b1d22", { headrestFront: "#1b1d22", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" })),
    make("brezza", "black-beige", "Black - Beige", "#1b1d22", "#d8c6a4", "#c9b590", "#181a1f", "#d8c6a4",
      bolsterCenterZones("#d8c6a4", "#1b1d22", { headrestFront: "#1b1d22", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" })),
    make("brezza", "black-red", "Black - Red", "#1b1d22", "#c41e26", "#b21e25", "#181a1f", "#d41c2c",
      bolsterCenterZones("#c41e26", "#1b1d22", { headrestFront: "#1b1d22", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" })),
    make("brezza", "black-tan", "Black - Tan", "#1b1d22", "#b56a30", "#a6602c", "#181a1f", "#cf8348",
      bolsterCenterZones("#b56a30", "#1b1d22", { headrestFront: "#1b1d22", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" })),
    make("brezza", "black-blue", "Black - Blue", "#1b1d22", "#1a5cb8", "#1d58a8", "#181a1f", "#3478d8",
      bolsterCenterZones("#1a5cb8", "#1b1d22", { headrestFront: "#1b1d22", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" })),
    make("brezza", "black-maroon", "Black - Maroon", "#1b1d22", "#6e1a26", "#641923", "#181a1f", "#942535",
      bolsterCenterZones("#6e1a26", "#1b1d22", { headrestFront: "#1b1d22", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" })),
    make("brezza", "black-white", "Black - White", "#1b1d22", "#e8eaed", "#d8dce0", "#181a1f", "#eef0f2",
      bolsterCenterZones("#e8eaed", "#1b1d22", { headrestFront: "#1b1d22", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" })),
    make("brezza", "black-orange", "Black - Orange", "#1b1d22", "#e06d1a", "#cf6318", "#181a1f", "#f08230",
      bolsterCenterZones("#e06d1a", "#1b1d22", { headrestFront: "#1b1d22", shoulderUpper: "#1b1d22", shoulderCrown: "#1b1d22" }))
  ],

  dzire: [
    make("dzire", "beige-black", "Beige & Black", "#d8c6a4", "#1b1d22", "#d1be9a", "#191b20", "#d8c6a4",
      bolsterCenterZones("#d8c6a4", "#1b1d22")),
    make("dzire", "all-black", "All Black", "#191b20", null, "#191b20", "#14161a", "#454a54",
      solidZones("#191b20")),
    make("dzire", "grey-black", "Grey & Black", "#878c94", "#1b1d22", "#82878f", "#191b20", "#a8aeb8",
      bolsterCenterZones("#878c94", "#1b1d22")),
    make("dzire", "brown-black", "Brown & Black", "#b46026", "#1b1d22", "#ab5b24", "#191b20", "#cf7b3c",
      bolsterCenterZones("#b46026", "#1b1d22")),
    make("dzire", "red-black", "Red & Black", "#cc1e28", "#1b1d22", "#bf1d26", "#191b20", "#e0303a",
      bolsterCenterZones("#cc1e28", "#1b1d22")),
    make("dzire", "blue-black", "Blue & Black", "#1c5ec2", "#1b1d22", "#1c5ab8", "#191b20", "#3a7de0",
      bolsterCenterZones("#1c5ec2", "#1b1d22")),
    make("dzire", "wine-red", "Wine Red", "#781828", null, "#781828", "#5c121e", "#9e2438",
      solidZones("#781828")),
    make("dzire", "cream-wine", "Cream & Wine", "#e2d6bc", "#741a28", "#ddd0b4", "#701926", "#8c2232",
      bolsterCenterZones("#e2d6bc", "#741a28"))
  ],

  "grand-vitara": [
    make("grand-vitara", "jet-black", "Jet Black", "#17191e", null, "#17191e", "#121418", "#424650",
      solidZones("#17191e")),
    make("grand-vitara", "chocolate-brown", "Chocolate Brown", "#5a3928", null, "#5a3928", "#42291d", "#7a523c",
      solidZones("#5a3928")),
    make("grand-vitara", "beige-brown", "Beige & Brown", "#d9c6a2", "#593b29", "#d2be98", "#593b29", "#8c6546",
      bolsterCenterZones("#d9c6a2", "#593b29")),
    make("grand-vitara", "navy-blue-grey", "Navy Blue & Grey", "#1d3150", "#9ba0a8", "#9499a1", "#1d3150", "#2f4d78",
      twoTierBolsterZones("#a4a9b2", "#1d3150", { splitY: 0.70 })),
    make("grand-vitara", "black-red", "Black & Red", "#1a1c21", "#be1e26", "#9f1c22", "#181a1f", "#d41c2c",
      sportWingZones("#1a1c21", "#be1e26")),
    make("grand-vitara", "black-tan", "Black & Tan", "#1a1c21", "#c2702c", "#b06628", "#181a1f", "#d48640",
      sportWingZones("#1a1c21", "#c2702c"))
  ],

  ertiga: [
    make("ertiga", "beige-black", "Beige & Black", "#d8c6a4", "#1b1d22", "#d1be9a", "#191b20", "#d8c6a4",
      bolsterCenterZones("#d8c6a4", "#1b1d22")),
    make("ertiga", "black-sport", "Black Sport", "#181a1f", null, "#181a1f", "#14161a", "#4a505c",
      solidZones("#181a1f")),
    make("ertiga", "grey-black", "Grey & Black", "#878c94", "#1b1d22", "#82878f", "#191b20", "#a8aeb8",
      bolsterCenterZones("#878c94", "#1b1d22")),
    make("ertiga", "brown-black", "Brown & Black", "#b46026", "#1b1d22", "#ab5b24", "#191b20", "#cf7b3c",
      bolsterCenterZones("#b46026", "#1b1d22")),
    make("ertiga", "red-black", "Red & Black", "#cc1e28", "#1b1d22", "#bf1d26", "#191b20", "#e0303a",
      bolsterCenterZones("#cc1e28", "#1b1d22")),
    make("ertiga", "blue-black", "Blue & Black", "#1c5ec2", "#1b1d22", "#1c5ab8", "#191b20", "#3a7de0",
      bolsterCenterZones("#1c5ec2", "#1b1d22")),
    make("ertiga", "wine-red", "Wine Red", "#781828", null, "#781828", "#5c121e", "#9e2438",
      solidZones("#781828")),
    make("ertiga", "cream-wine", "Cream & Wine", "#e2d6bc", "#741a28", "#ddd0b4", "#701926", "#8c2232",
      bolsterCenterZones("#e2d6bc", "#741a28"))
  ]
};
