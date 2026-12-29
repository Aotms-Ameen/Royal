/**
 * RACEX — Multi-Zone Seat Cover Pattern Builders
 *
 * Shared pure-JS helpers used by all 5 manufacturer seat-cover databases to
 * produce normalized 11-zone colour mappings matching each model's actual
 * catalogue sheet design.
 *
 * Zones (11):
 *   headrestFront, headrestSide, shoulderUpper, shoulderCrown,
 *   backrestCenter, backrestWing, backrestBolster,
 *   cushionCenter, cushionWing, cushionBolster, outerBack
 *
 * Split modes:
 *   0 = none (pure UV-panel seam boundaries)
 *   1 = nexon-chest (curved upper-chest shield on backrestCenter)
 *   2 = upper-yoke (horizontal shoulder yoke across backrestCenter + backrestWing)
 *   3 = venue-yoke (slightly arched shoulder yoke across backrestCenter + backrestWing)
 */

export function solidZones(col) {
  return {
    pattern: "solid",
    splitMode: 0,
    splitY: 0.72,
    splitUpperHex: col,
    headrestFront: col,
    headrestSide: col,
    shoulderUpper: col,
    shoulderCrown: col,
    backrestCenter: col,
    backrestWing: col,
    backrestBolster: col,
    cushionCenter: col,
    cushionWing: col,
    cushionBolster: col,
    outerBack: col
  };
}

export function bolsterCenterZones(centerCol, bolsterCol, opts = {}) {
  return {
    pattern: "bolster-center",
    splitMode: 0,
    splitY: 0.72,
    splitUpperHex: opts.shoulderUpper ?? centerCol,
    headrestFront: opts.headrestFront ?? centerCol,
    headrestSide: opts.headrestSide ?? bolsterCol,
    shoulderUpper: opts.shoulderUpper ?? centerCol,
    shoulderCrown: opts.shoulderCrown ?? centerCol,
    backrestCenter: centerCol,
    backrestWing: opts.backrestWing ?? bolsterCol,
    backrestBolster: bolsterCol,
    cushionCenter: centerCol,
    cushionWing: opts.cushionWing ?? bolsterCol,
    cushionBolster: bolsterCol,
    outerBack: opts.outerBack ?? bolsterCol
  };
}

export function wideCenterBolsterZones(centerCol, bolsterCol, opts = {}) {
  return {
    pattern: "wide-center-bolster",
    splitMode: 0,
    splitY: 0.72,
    splitUpperHex: opts.shoulderUpper ?? centerCol,
    headrestFront: opts.headrestFront ?? centerCol,
    headrestSide: opts.headrestSide ?? bolsterCol,
    shoulderUpper: opts.shoulderUpper ?? centerCol,
    shoulderCrown: opts.shoulderCrown ?? centerCol,
    backrestCenter: centerCol,
    backrestWing: opts.backrestWing ?? centerCol,
    backrestBolster: bolsterCol,
    cushionCenter: centerCol,
    cushionWing: opts.cushionWing ?? centerCol,
    cushionBolster: bolsterCol,
    outerBack: opts.outerBack ?? bolsterCol
  };
}

export function sportWingZones(baseCol, wingCol, opts = {}) {
  return {
    pattern: "sport-wing",
    splitMode: 0,
    splitY: 0.72,
    splitUpperHex: baseCol,
    headrestFront: opts.headrestFront ?? baseCol,
    headrestSide: opts.headrestSide ?? baseCol,
    shoulderUpper: opts.shoulderUpper ?? baseCol,
    shoulderCrown: opts.shoulderCrown ?? baseCol,
    backrestCenter: baseCol,
    backrestWing: wingCol,
    backrestBolster: opts.backrestBolster ?? baseCol,
    cushionCenter: baseCol,
    cushionWing: wingCol,
    cushionBolster: opts.cushionBolster ?? baseCol,
    outerBack: opts.outerBack ?? baseCol
  };
}

export function upperYokeZones(baseCol, yokeCol, opts = {}) {
  return {
    pattern: "upper-yoke",
    splitMode: 2,
    splitY: opts.splitY ?? 0.72,
    splitUpperHex: yokeCol,
    headrestFront: opts.headrestFront ?? yokeCol,
    headrestSide: opts.headrestSide ?? baseCol,
    shoulderUpper: opts.shoulderUpper ?? yokeCol,
    shoulderCrown: opts.shoulderCrown ?? yokeCol,
    backrestCenter: baseCol,
    backrestWing: opts.backrestWing ?? baseCol,
    backrestBolster: opts.bolsterCol ?? baseCol,
    cushionCenter: baseCol,
    cushionWing: opts.cushionWing ?? baseCol,
    cushionBolster: opts.bolsterCol ?? baseCol,
    outerBack: opts.outerBack ?? baseCol
  };
}

export function venueYokeZones(centerCol, darkCol) {
  return {
    pattern: "venue-yoke",
    splitMode: 3,
    splitY: 0.76,
    splitUpperHex: darkCol,
    headrestFront: darkCol,
    headrestSide: darkCol,
    shoulderUpper: darkCol,
    shoulderCrown: darkCol,
    backrestCenter: centerCol,
    backrestWing: centerCol,
    backrestBolster: darkCol,
    cushionCenter: centerCol,
    cushionWing: centerCol,
    cushionBolster: darkCol,
    outerBack: darkCol
  };
}

export function nexonChestZones(chestCol, greyCol, opts = {}) {
  const headrestCol = opts.headrestCol ?? chestCol;
  return {
    pattern: "nexon-chest",
    splitMode: 1,
    splitY: opts.splitY ?? 0.44,
    splitUpperHex: chestCol,
    headrestFront: headrestCol,
    headrestSide: headrestCol,
    shoulderUpper: chestCol,
    shoulderCrown: greyCol,
    backrestCenter: greyCol,
    backrestWing: greyCol,
    backrestBolster: greyCol,
    cushionCenter: greyCol,
    cushionWing: greyCol,
    cushionBolster: greyCol,
    outerBack: greyCol
  };
}

export function twoTierBolsterZones(lowerCenterCol, upperBolsterCol, opts = {}) {
  return {
    pattern: "two-tier-bolster",
    splitMode: 2,
    splitY: opts.splitY ?? 0.68,
    splitUpperHex: upperBolsterCol,
    headrestFront: opts.headrestFront ?? upperBolsterCol,
    headrestSide: opts.headrestSide ?? upperBolsterCol,
    shoulderUpper: upperBolsterCol,
    shoulderCrown: upperBolsterCol,
    backrestCenter: lowerCenterCol,
    backrestWing: upperBolsterCol,
    backrestBolster: upperBolsterCol,
    cushionCenter: lowerCenterCol,
    cushionWing: upperBolsterCol,
    cushionBolster: upperBolsterCol,
    outerBack: upperBolsterCol
  };
}

function isDarkHex(hex) {
  if (!hex || typeof hex !== "string") return false;
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 78;
}

/**
 * Resolves the active 11-zone colour configuration for a seat-cover option.
 * - Single-colour options ALWAYS preserve their solid single-colour mapping.
 * - `"catalogue"` (default) returns the exact verified RACEX catalogue zones.
 * - Two-colour options may override layout with `"bolster-center"`,
 *   `"sport-wing"`, `"upper-yoke"`, or `"chest-shield"`.
 *
 * @param {Object | null} seatOption
 * @param {string | null | undefined} patternOverrideId
 * @returns {Object | null}
 */
export function resolveSeatZonesForPattern(seatOption, patternOverrideId) {
  if (!seatOption || !seatOption.material3d) return null;
  const baseZones = seatOption.material3d.zones || null;
  if (!patternOverrideId || patternOverrideId === "catalogue" || !seatOption.secondaryColour) {
    return baseZones;
  }

  const primary = seatOption.primaryColour;
  const secondary = seatOption.secondaryColour;

  switch (patternOverrideId) {
    case "bolster-center":
      return bolsterCenterZones(primary, secondary);
    case "sport-wing":
      return isDarkHex(primary)
        ? sportWingZones(primary, secondary)
        : sportWingZones(secondary, primary);
    case "upper-yoke":
      return upperYokeZones(primary, secondary, {
        splitY: 0.72,
        headrestFront: secondary,
        headrestSide: primary
      });
    case "chest-shield":
      return nexonChestZones(primary, secondary, { headrestCol: primary });
    default:
      return baseZones;
  }
}
