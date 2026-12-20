/**
 * ─────────────────────────────────────────────────────────────
 *  SWG SIZES OVER THE ENAMEL (for the SWG converter)
 *  Used by the SWG to mm / inch converter page and by the
 *  "Alternate SWG" column of the gauge table.
 *
 *  - Bare sizes are the official SWG sizes (BS 3737), which are
 *    defined in inches. mm = inch × 25.4.
 *  - The typical reading is what a micrometer shows over the
 *    enamel, read to 0.01 mm. SWG 17 to 36 are field readings
 *    (fieldMm below). The other sizes are estimated as bare copper
 *    plus the Grade 2 minimum enamel, which is where the field
 *    readings sit on average.
 *  - The Grade 2 range (medium covering, IEC 60317-0-1 /
 *    IS 13730-0-1) is shown next to it as the standard.
 *  - To change a typical reading, edit fieldMm.
 * ─────────────────────────────────────────────────────────────
 */

/** Smallest and largest gauge (by number) shown in the converter. */
export const converterRange = { from: 10, to: 45 };

const MM_PER_INCH = 25.4;

/** Official bare SWG diameter in inches, SWG 10 to 50. */
const swgInch: Record<number, number> = {
  10: 0.128, 11: 0.116, 12: 0.104, 13: 0.092, 14: 0.08, 15: 0.072, 16: 0.064, 17: 0.056,
  18: 0.048, 19: 0.04, 20: 0.036, 21: 0.032, 22: 0.028, 23: 0.024, 24: 0.022, 25: 0.02,
  26: 0.018, 27: 0.0164, 28: 0.0148, 29: 0.0136, 30: 0.0124, 31: 0.0116, 32: 0.0108, 33: 0.01,
  34: 0.0092, 35: 0.0084, 36: 0.0076, 37: 0.0068, 38: 0.006, 39: 0.0052, 40: 0.0048, 41: 0.0044,
  42: 0.004, 43: 0.0036, 44: 0.0032, 45: 0.0028, 46: 0.0024, 47: 0.002, 48: 0.0016, 49: 0.0012,
  50: 0.001,
};

/**
 * Grade 2 enamel: [minimum increase in diameter, maximum overall diameter], both in mm.
 * So the diameter over the enamel lies between (bare + minimum increase) and the maximum.
 */
const grade2: Record<number, [number, number]> = {
  10: [0.086, 3.38], 11: [0.084, 3.072], 12: [0.081, 2.764], 13: [0.079, 2.455],
  14: [0.077, 2.147], 15: [0.075, 1.941], 16: [0.073, 1.735], 17: [0.071, 1.528],
  18: [0.067, 1.318], 19: [0.065, 1.113], 20: [0.063, 1.008], 21: [0.06, 0.902],
  22: [0.056, 0.795], 23: [0.05, 0.684], 24: [0.047, 0.629], 25: [0.047, 0.578],
  26: [0.045, 0.523], 27: [0.042, 0.48], 28: [0.042, 0.435], 29: [0.038, 0.401],
  30: [0.035, 0.367], 31: [0.035, 0.347], 32: [0.033, 0.323], 33: [0.033, 0.303],
  34: [0.032, 0.281], 35: [0.029, 0.255], 36: [0.027, 0.232], 37: [0.025, 0.21],
  38: [0.023, 0.186], 39: [0.021, 0.163], 40: [0.019, 0.155], 41: [0.017, 0.137],
  42: [0.017, 0.127], 43: [0.016, 0.115], 44: [0.015, 0.107], 45: [0.012, 0.091],
};

/**
 * Typical micrometer reading over the enamel, in mm (read to 0.01 mm).
 * Field readings from a handwritten note, Dec 2026. The note gave the bare
 * sizes for SWG 18 (1.21) and SWG 24 (0.56) by mistake; those two were corrected.
 */
const fieldMm: Record<number, number> = {
  17: 1.49, 18: 1.28, 19: 1.07, 20: 0.97, 21: 0.87, 22: 0.77, 23: 0.67, 24: 0.61,
  25: 0.55, 26: 0.51, 27: 0.46, 28: 0.41, 29: 0.38, 30: 0.35, 31: 0.33, 32: 0.31,
  33: 0.28, 34: 0.26, 35: 0.24, 36: 0.22,
};

/** Bare copper diameter in mm (unrounded). */
export const bareMm = (swg: number) => swgInch[swg] * MM_PER_INCH;
const areaMm2 = (swg: number) => (Math.PI / 4) * bareMm(swg) ** 2;

// ── Alternate SWG: two thinner wires wound together ──────────
//  Pairs are the same gauge (25 + 25) or two neighbouring gauges (27 + 28),
//  picked so their copper area is closest to the single wire.

export type Alternate = {
  /** Thicker of the two wires (smaller SWG number) */
  a: number;
  /** Thinner of the two wires */
  b: number;
  /** Copper area difference vs the single wire, as a fraction (0.02 = 2% more copper) */
  diff: number;
};

/** A pair is only suggested if its copper area is within this fraction of the single wire. */
export const ALTERNATE_LIMIT = 0.06;
/** A same-gauge pair is preferred unless a mixed pair is this much closer. */
const SAME_GAUGE_PREFERENCE = 0.01;

export function alternateFor(swg: number): Alternate | null {
  const target = areaMm2(swg);
  let same: Alternate | null = null;
  let mixed: Alternate | null = null;
  for (let a = swg + 1; a <= 50; a++) {
    for (let b = a; b <= Math.min(50, a + 1); b++) {
      if (!swgInch[a] || !swgInch[b]) continue;
      const diff = (areaMm2(a) + areaMm2(b) - target) / target;
      const pair = { a, b, diff };
      if (a === b) {
        if (!same || Math.abs(diff) < Math.abs(same.diff)) same = pair;
      } else if (!mixed || Math.abs(diff) < Math.abs(mixed.diff)) {
        mixed = pair;
      }
    }
  }
  const candidates = [same, mixed].filter((p): p is Alternate => p !== null && Math.abs(p.diff) <= ALTERNATE_LIMIT);
  if (!candidates.length) return null;
  if (same && candidates.includes(same) && mixed && candidates.includes(mixed)) {
    return Math.abs(same.diff) <= Math.abs(mixed.diff) + SAME_GAUGE_PREFERENCE ? same : mixed;
  }
  return candidates[0];
}

/** "25 + 25" */
export const alternateLabel = (alt: Alternate) => `${alt.a} + ${alt.b}`;
/** "+2.0%" / "−1.1%" */
export const alternateDiff = (alt: Alternate) => {
  const pct = (alt.diff * 100).toFixed(1);
  if (pct === '0.0' || pct === '-0.0') return '±0.0%';
  return alt.diff > 0 ? `+${pct}%` : `−${pct.slice(1)}%`;
};

// ── Sizes for the converter ──────────────────────────────────

export type SwgSize = {
  swg: number;
  /** Bare copper diameter, mm */
  bare: number;
  /** Smallest diameter over Grade 2 enamel, mm (bare + minimum increase) */
  min: number;
  /** Largest diameter over Grade 2 enamel, mm */
  max: number;
  /** What a micrometer usually reads over the enamel, mm, to 0.01 mm */
  typical: number;
  /** true if `typical` is a field reading, false if it is estimated */
  measured: boolean;
  /** Readings from `low` to `high` (mm) count as this gauge outright */
  low: number;
  high: number;
  alternate: Alternate | null;
};

/**
 * How close a reading must be to a gauge's typical reading to count as that gauge
 * outright, as a share of the gap to the next gauge on that side. Readings further
 * out are reported as "between" two gauges.
 */
const MATCH_SHARE = 0.3;
const round2 = (n: number) => Math.round(n * 100) / 100;

export const swgSizes: SwgSize[] = [];
for (let swg = converterRange.from; swg <= converterRange.to; swg++) {
  const bare = bareMm(swg);
  const [minIncrease, max] = grade2[swg];
  const min = bare + minIncrease;
  const measured = swg in fieldMm;
  const typical = measured ? fieldMm[swg] : round2(min);
  swgSizes.push({ swg, bare, min, max, typical, measured, low: 0, high: 0, alternate: alternateFor(swg) });
}
// Match ranges: a share of the gap to each neighbour. The end gauges use the gap on their one side.
swgSizes.forEach((s, i) => {
  const thicker = swgSizes[i - 1];
  const thinner = swgSizes[i + 1];
  const gapUp = thicker ? thicker.typical - s.typical : s.typical - thinner.typical;
  const gapDown = thinner ? s.typical - thinner.typical : gapUp;
  s.high = s.typical + gapUp * MATCH_SHARE;
  s.low = s.typical - gapDown * MATCH_SHARE;
});

export const toInch = (mm: number) => mm / MM_PER_INCH;
export const toMm = (inch: number) => inch * MM_PER_INCH;

/** Display rounding: mm to 3 decimals, typical readings to 2 decimals, inch to 4 decimals. */
export const show = {
  mm: (n: number) => n.toFixed(3),
  typical: (n: number) => n.toFixed(2),
  inch: (n: number) => toInch(n).toFixed(4),
};

export type Match = {
  size: SwgSize;
  /** true if the reading is inside this gauge's match range (low to high) */
  inRange: boolean;
  /** The other gauge the reading sits between, when it is not inside the match range */
  neighbour: SwgSize | null;
};

const EPS = 1e-9;

/**
 * Finds the gauge for a diameter measured over the enamel: the gauge with the
 * nearest typical reading. Returns null if the reading is clearly outside SWG 10 to 45.
 */
export function matchEnamelled(mm: number, sizes: SwgSize[] = swgSizes): Match | null {
  if (!Number.isFinite(mm) || mm <= 0) return null;
  const thickest = sizes[0];
  const thinnest = sizes[sizes.length - 1];
  if (mm > thickest.typical * 1.08 || mm < thinnest.typical * 0.92) return null;

  let best = sizes[0];
  for (const s of sizes) {
    const d = Math.abs(s.typical - mm);
    const bestD = Math.abs(best.typical - mm);
    // Exactly halfway: take the thinner gauge, since enamel varies upward from the typical reading.
    if (d < bestD - EPS || (Math.abs(d - bestD) <= EPS && s.swg > best.swg)) best = s;
  }
  if (mm >= best.low - EPS && mm <= best.high + EPS) return { size: best, inRange: true, neighbour: null };

  // Outside the match range: report the gauge on the other side of the reading as well.
  const i = sizes.indexOf(best);
  const other = mm > best.typical ? sizes[i - 1] : sizes[i + 1];
  return { size: best, inRange: false, neighbour: other ?? null };
}

// ── Sliding scale (log scale, so thin and thick wires both get room) ──

const SCALE_LO = 0.075; // mm, left end of the scale
const SCALE_HI = 3.5; // mm, right end of the scale
const span = Math.log(SCALE_HI) - Math.log(SCALE_LO);

/** Position (0 to 1) of a diameter on the scale. */
export const scalePos = (mm: number) => Math.min(1, Math.max(0, (Math.log(mm) - Math.log(SCALE_LO)) / span));
/** Diameter at a position (0 to 1) on the scale. */
export const scaleMm = (pos: number) => Math.exp(Math.log(SCALE_LO) + pos * span);

/** Finds the gauge for a bare copper reading (enamel removed), by nearest bare diameter. */
export function matchBare(mm: number, sizes: SwgSize[] = swgSizes): SwgSize | null {
  if (!Number.isFinite(mm) || mm <= 0) return null;
  const thickest = sizes[0];
  const thinnest = sizes[sizes.length - 1];
  if (mm > thickest.bare * 1.08 || mm < thinnest.bare * 0.92) return null;
  let best = sizes[0];
  for (const s of sizes) if (Math.abs(s.bare - mm) < Math.abs(best.bare - mm)) best = s;
  return best;
}
