// Handicap-aligned performance data.
//
// Every figure here is copied from a published secondary source (articles
// reporting Shot Scope's amateur shot-tracking data). None is estimated or
// interpolated by us. Where sources disagree, the row is marked "conflicting"
// and the engine will not build a question from it.
//
// Before launch: replace this file with licensed data (see docs/research.md,
// "Data licensing"). Publishers' figures are fine to cite, but a commercial app
// should hold a licence or written permission.

import type { HandicapBand } from "../types.ts";

export type Confidence = "high" | "medium" | "conflicting";

export interface Source {
  id: string;
  publisher: string;
  title: string;
  url: string;
  /** Underlying data owner, when the publisher is reporting someone else's data. */
  dataOwner: string;
  accessed: string;
}

export interface Stat {
  key: string;
  label: string;
  /** Percent values by handicap band. Missing bands were not published. */
  values: Partial<Record<HandicapBand, number>>;
  sourceId: string;
  confidence: Confidence;
  note?: string;
}

export const SOURCES: Record<string, Source> = {
  "mgs-putting-chart": {
    id: "mgs-putting-chart",
    publisher: "MyGolfSpy",
    title: "Putting Make Percentage By Handicap (Full Chart)",
    url: "https://mygolfspy.com/news-opinion/putting-make-percentage-by-handicap-full-chart-are-you-above-or-below-average/",
    dataOwner: "Shot Scope",
    accessed: "2026-11-30",
  },
  "fcg-shotscope-putting-2025": {
    id: "fcg-shotscope-putting-2025",
    publisher: "First Call Golf (Shot Scope press release, 21 Nov 2025)",
    title: "Shot Scope breaks down the stats of putting",
    url: "https://www.firstcallgolf.com/industry-news/release/2025-11-21/the-thrill-of-draining-bombs-and-the-agony-of-short-misses",
    dataOwner: "Shot Scope",
    accessed: "2026-11-30",
  },
  "shotscope-putting-blog": {
    id: "shotscope-putting-blog",
    publisher: "Shot Scope blog",
    title: "Putting make percentages by handicap - how do you compare?",
    url: "https://shotscope.com/blog/practice-green/stats-and-data/putting-make-percentages-by-handicap-how-do-you-compare/",
    dataOwner: "Shot Scope",
    accessed: "2026-11-30",
  },
  "gm-up-and-down-50": {
    id: "gm-up-and-down-50",
    publisher: "Golf Monthly (sponsored by Shot Scope)",
    title: "Scratch vs 10 vs 20: how often do amateur golfers get up and down from inside 50 yards",
    url: "https://www.golfmonthly.com/features/scratch-vs-10-vs-20-how-often-do-amateur-golfers-get-up-and-down-from-inside-50-yards",
    dataOwner: "Shot Scope",
    accessed: "2026-11-30",
  },
  "gm-gir-2026": {
    id: "gm-gir-2026",
    publisher: "Golf Monthly",
    title: "How many greens in regulation do 5-, 10- and 15-handicap golfers hit on average?",
    url: "https://www.golfmonthly.com/features/how-many-greens-in-regulation-5-10-and-15-handicap-golfers",
    dataOwner: "Shot Scope",
    accessed: "2026-11-30",
  },
};

export const STATS: Stat[] = [
  // ── Putting: one-putt (make) percentage by distance ──────────────────────
  {
    key: "putt.0-3ft",
    label: "Putts made from 0–3 ft",
    values: { 0: 98, 5: 96, 10: 96, 15: 93, 20: 90, 25: 88 },
    sourceId: "mgs-putting-chart",
    confidence: "high",
    note: "Same figures published by First Call Golf's Shot Scope release.",
  },
  {
    key: "putt.3-6ft",
    label: "Putts made from 3–6 ft",
    values: { 0: 76, 5: 67, 10: 65, 15: 59, 20: 55, 25: 48 },
    sourceId: "mgs-putting-chart",
    confidence: "high",
  },
  {
    key: "putt.6-9ft",
    label: "Putts made from 6–9 ft",
    values: { 0: 49, 5: 44, 10: 39, 15: 36, 20: 33, 25: 30 },
    sourceId: "mgs-putting-chart",
    confidence: "high",
  },
  {
    key: "putt.9-12ft",
    label: "Putts made from 9–12 ft",
    values: { 0: 34, 5: 34, 10: 26, 15: 22, 20: 18, 25: 17 },
    sourceId: "mgs-putting-chart",
    confidence: "high",
  },
  {
    key: "putt.12-18ft",
    label: "Putts made from 12–18 ft",
    values: { 0: 25.1, 5: 23.9, 10: 20.2, 15: 20.2, 20: 18.8, 25: 16.0 },
    sourceId: "shotscope-putting-blog",
    confidence: "conflicting",
    note: "MyGolfSpy's chart gives 19% (scratch) and 12% (25 hcp) for the same band.",
  },
  {
    key: "putt.18-24ft",
    label: "Putts made from 18–24 ft",
    values: { 0: 12, 5: 13, 10: 10, 15: 9, 20: 7, 25: 6 },
    sourceId: "fcg-shotscope-putting-2025",
    confidence: "high",
    note: "Scratch and 25-hcp values match MyGolfSpy's chart.",
  },
  {
    key: "putt.24-30ft",
    label: "Putts made from 24–30 ft",
    values: { 0: 8.3, 5: 10.1, 10: 5.4, 15: 7.8, 20: 6.8, 25: 6.3 },
    sourceId: "shotscope-putting-blog",
    confidence: "conflicting",
    note: "MyGolfSpy's chart gives 7% (scratch) and 4% (25 hcp). Small samples; not monotonic.",
  },
  {
    key: "putt.30ft+",
    label: "Putts made from 30 ft and over",
    values: { 0: 4.3, 5: 4.3, 10: 2.8, 15: 3.2, 20: 1.9, 25: 2.3 },
    sourceId: "shotscope-putting-blog",
    confidence: "conflicting",
    note: "MyGolfSpy's chart gives 4% (scratch) and 2% (25 hcp).",
  },

  // ── Short game ───────────────────────────────────────────────────────────
  {
    key: "updown.inside-50y",
    label: "Up and down from inside 50 yards",
    values: { 0: 54, 5: 47, 10: 39, 15: 34, 20: 31 },
    sourceId: "gm-up-and-down-50",
    confidence: "medium",
    note: "25-hcp figure not published. Sponsored article reporting Shot Scope data.",
  },

  // ── Long game ────────────────────────────────────────────────────────────
  {
    key: "gir.overall",
    label: "Greens in regulation",
    values: { 0: 59, 5: 41, 10: 32, 15: 21 },
    sourceId: "gm-gir-2026",
    confidence: "conflicting",
    note: "An earlier Golf Monthly table (also Shot Scope) gives 52/37/32/23/19/15. Editions differ.",
  },
];

const BY_KEY = new Map(STATS.map((s) => [s.key, s]));

export function getStat(key: string): Stat {
  const stat = BY_KEY.get(key);
  if (!stat) throw new Error(`Unknown stat: ${key}`);
  return stat;
}

/** The published value for a band, or null if that band was not published. */
export function statValue(key: string, band: HandicapBand): number | null {
  return getStat(key).values[band] ?? null;
}

/** Stats safe to build questions from. */
export function isUsable(stat: Stat): boolean {
  return stat.confidence !== "conflicting";
}
