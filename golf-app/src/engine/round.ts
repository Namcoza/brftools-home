// Building a round: which scenarios, in what order.

import type { HandicapBand, Scenario, ScenarioKind } from "../content/types.ts";
import { defaultTierWeights } from "./band.ts";
import { isPlayable } from "./eligibility.ts";
import { seededRng, shuffle, type Rng } from "./rng.ts";

export interface ScenarioStat {
  seen: number;
  correct: number;
  lastSeen: string; // ISO
  lastCorrect: boolean;
}

export interface BuildOptions {
  band: HandicapBand;
  holes: number;
  seed: number;
  stats: Record<string, ScenarioStat>;
  /** Restrict to these topics (practice mode). */
  topics?: string[];
}

/** Share of a 9-hole round by scenario kind. Scales with round length. */
const MIX: Record<ScenarioKind, number> = { rule: 6 / 9, odds: 2 / 9, decision: 1 / 9 };

/**
 * Priority: holes you got wrong last time come back first (simple spaced
 * repetition), then holes you've never seen, then the ones seen longest ago.
 * Rules holes are weighted towards the tier that suits the band.
 */
function priority(s: Scenario, band: HandicapBand, stat: ScenarioStat | undefined, rng: Rng): number {
  const tier = defaultTierWeights(band)[s.tier];
  let p = tier;
  if (!stat) p += 3;
  else if (!stat.lastCorrect) p += 10; // always outranks unseen holes
  return p + rng() * 2;
}

export function buildRound(all: Scenario[], opts: BuildOptions): string[] {
  const rng = seededRng(opts.seed);
  const pool = all.filter(
    (s) => isPlayable(s, opts.band) && (!opts.topics || opts.topics.includes(s.topic)),
  );

  const byKind = (kind: ScenarioKind) =>
    pool
      .filter((s) => s.kind === kind)
      .map((s) => ({ s, p: priority(s, opts.band, opts.stats[s.id], rng) }))
      .sort((a, b) => b.p - a.p)
      .map((x) => x.s);

  const ranked = { rule: byKind("rule"), odds: byKind("odds"), decision: byKind("decision") };
  const picked: Scenario[] = [];
  for (const kind of ["decision", "odds", "rule"] as const) {
    const want = Math.round(MIX[kind] * opts.holes);
    picked.push(...ranked[kind].slice(0, want));
  }
  // Fill any shortfall (e.g. a topic filter with few items) from what's left.
  const rest = [...ranked.rule, ...ranked.odds, ...ranked.decision].filter((s) => !picked.includes(s));
  while (picked.length < opts.holes && rest.length > 0) picked.push(rest.shift() as Scenario);

  return shuffle(picked.slice(0, opts.holes), rng).map((s) => s.id);
}

/** The same "hole of the day" for everyone at a band, from the date alone. */
export function dailySeed(isoDate: string): number {
  let h = 2166136261;
  for (const ch of isoDate.slice(0, 10)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

/** Answer choices are shown in a stable shuffled order per round and hole. */
export function choiceOrder(ids: string[], seed: number, hole: number): string[] {
  return shuffle(ids, seededRng(seed + hole * 7919));
}
