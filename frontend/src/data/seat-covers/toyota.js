/**
 * RACEX — Model-Specific Seat Cover Catalogue Database: Toyota
 * Source: Uploaded RACEX Toyota Seat Covers catalogue sheet.
 * Exactly two models supported: Innova HyCross and Innova Crysta (no generic Innova).
 * NOTE: The fourth Innova Crysta option was obscured in the uploaded screenshot and is intentionally omitted.
 */

import {
  solidZones,
  bolsterCenterZones,
  wideCenterBolsterZones,
  sportWingZones
} from "./zonePatterns.js";

const make = (modelId, slug, label, primaryColour, secondaryColour, seatHex, accentHex, defaultStitchHex, zones) => ({
  id: `${modelId}-${slug}`,
  label,
  primaryColour,
  secondaryColour,
  imagePath: `/seat-covers/toyota/${modelId}/${slug}.webp`,
  material3d: { seatHex, accentHex, defaultStitchHex, zones },
  modelId,
  manufacturer: "Toyota"
});

export const TOYOTA_SEAT_COVERS = {
  "innova-hycross": [
    make("innova-hycross", "chocolate-brown-black", "Chocolate Brown & Black", "#4c2c1f", "#181a1f", "#4c2c1f", "#181a1f", "#734634",
      bolsterCenterZones("#4c2c1f", "#181a1f")),
    make("innova-hycross", "beige-brown", "Beige & Brown", "#d4b98d", "#4e2e20", "#cfb386", "#4e2e20", "#825b3d",
      bolsterCenterZones("#d4b98d", "#4e2e20")),
    make("innova-hycross", "jet-black", "Jet Black", "#17191e", null, "#17191e", "#121418", "#424650",
      solidZones("#17191e")),
    make("innova-hycross", "grey-black", "Grey & Black", "#7c818a", "#191b20", "#797e87", "#181a1f", "#a0a6b0",
      bolsterCenterZones("#7c818a", "#191b20")),
    make("innova-hycross", "navy-blue", "Navy Blue", "#1c3154", null, "#1c3154", "#152540", "#355587",
      solidZones("#1c3154")),
    make("innova-hycross", "wine-black", "Wine & Black", "#681926", "#181a1f", "#681926", "#181a1f", "#8e2436",
      bolsterCenterZones("#681926", "#181a1f"))
  ],

  // Fourth Innova Crysta catalogue option was obscured in the uploaded screenshot and intentionally omitted.
  "innova-crysta": [
    make("innova-crysta", "tan-brown-black", "Tan Brown Black", "#9c5a34", "#191b20", "#9c5a34", "#191b20", "#c47748",
      wideCenterBolsterZones("#9c5a34", "#191b20")),
    make("innova-crysta", "beige-brown", "Beige Brown", "#d6be96", "#5e3d28", "#cfb58b", "#5e3d28", "#8d6342",
      bolsterCenterZones("#d6be96", "#5e3d28")),
    make("innova-crysta", "black-red", "Black Red", "#1a1c21", "#b81d26", "#8c1a20", "#181a1f", "#d41c2c",
      sportWingZones("#1a1c21", "#b81d26"))
  ]
};
