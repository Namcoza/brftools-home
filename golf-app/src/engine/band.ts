// Mapping what the player tells us onto the handicap bands our data covers.

import { BANDS, type HandicapBand } from "../content/types.ts";

/** Nearest published band. Indexes above 25 use 25: the data stops there. */
export function bandFromIndex(index: number): HandicapBand {
  if (!Number.isFinite(index)) throw new Error("Handicap index must be a number");
  const clamped = Math.min(Math.max(index, 0), 25);
  let best: HandicapBand = BANDS[0];
  for (const b of BANDS) {
    if (Math.abs(b - clamped) < Math.abs(best - clamped)) best = b;
  }
  return best;
}

/** For golfers without a handicap: typical 18-hole score on a par-72 course. */
export const TYPICAL_SCORES = [
  { id: "under-75", label: "Under 75", band: 0 },
  { id: "75-84", label: "75–84", band: 5 },
  { id: "85-89", label: "85–89", band: 10 },
  { id: "90-94", label: "90–94", band: 15 },
  { id: "95-99", label: "95–99", band: 20 },
  { id: "100-plus", label: "100 or more", band: 25 },
] as const satisfies readonly { id: string; label: string; band: HandicapBand }[];

export type TypicalScoreId = (typeof TYPICAL_SCORES)[number]["id"];

export function bandFromTypicalScore(id: TypicalScoreId): HandicapBand {
  const row = TYPICAL_SCORES.find((r) => r.id === id);
  if (!row) throw new Error(`Unknown typical score: ${id}`);
  return row.band;
}

export function bandLabel(band: HandicapBand): string {
  return band === 0 ? "Scratch" : `${band} handicap`;
}

/** Which tier of rules content suits a band, as a starting point. */
export function defaultTierWeights(band: HandicapBand): Record<"casual" | "club" | "competition", number> {
  if (band <= 5) return { casual: 1, club: 2, competition: 3 };
  if (band <= 15) return { casual: 2, club: 3, competition: 1 };
  return { casual: 3, club: 2, competition: 1 };
}
