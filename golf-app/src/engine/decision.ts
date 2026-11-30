// Expected strokes for decision scenarios, from the putting data.

import { getStat, isUsable, statValue } from "../content/data/stats.ts";
import type { DecisionOption, DecisionScenario, HandicapBand, Leave } from "../content/types.ts";

/**
 * Expected putts to hole out from a leave: one putt, plus one more when it
 * misses. This ignores three-putts, which the scenarios only use for leaves
 * inside 12 feet (published data: fewer than 10% three-putt from inside 14 ft
 * for handicaps of 20 and below).
 */
export function expectedPutts(leave: Leave, band: HandicapBand): number {
  const stat = getStat(leave.putt);
  if (!isUsable(stat)) throw new Error(`Stat ${stat.key} is not reliable enough for decisions`);
  const make = statValue(leave.putt, band);
  if (make === null) throw new Error(`Stat ${stat.key} has no value for band ${band}`);
  return 1 + (1 - make / 100);
}

export function expectedStrokes(option: DecisionOption, band: HandicapBand): number {
  return option.outcomes.reduce((sum, o) => sum + o.p * expectedPutts(o.leave, band), 0);
}

export interface DecisionResult {
  optionId: string;
  expected: number;
}

/** Options ranked best (lowest expected strokes) first. */
export function rankOptions(scenario: DecisionScenario, band: HandicapBand): DecisionResult[] {
  return scenario.options
    .map((o) => ({ optionId: o.id, expected: expectedStrokes(o, band) }))
    .sort((a, b) => a.expected - b.expected);
}
