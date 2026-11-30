// The "Rules Index": a handicap for rules knowledge, modelled loosely on the
// World Handicap System's best-8-of-20 idea. It is our own invention and is
// labelled as such in the app — it is not a WHS handicap.

export interface CompletedRound {
  finishedAt: string; // ISO date
  strokes: number;
  par: number;
}

/** How many of the most recent rounds count, by number of rounds played. */
function countingRounds(n: number): number {
  if (n < 3) return 0;
  if (n <= 5) return 1;
  if (n <= 8) return 2;
  if (n <= 11) return 3;
  if (n <= 14) return 4;
  if (n <= 16) return 5;
  if (n <= 18) return 6;
  if (n === 19) return 7;
  return 8;
}

/**
 * Average of the best differentials (strokes − par) among the last 20 rounds,
 * to one decimal. Negative is better than scratch, written "+1.2" in golf.
 * Returns null until three rounds are complete.
 */
export function rulesIndex(rounds: CompletedRound[]): number | null {
  const recent = [...rounds].sort((a, b) => b.finishedAt.localeCompare(a.finishedAt)).slice(0, 20);
  const take = countingRounds(recent.length);
  if (take === 0) return null;
  const best = recent
    .map((r) => r.strokes - r.par)
    .sort((a, b) => a - b)
    .slice(0, take);
  const avg = best.reduce((s, d) => s + d, 0) / take;
  return Math.round(avg * 10) / 10;
}

/** Golf writes better-than-scratch indexes with a plus sign. */
export function formatIndex(index: number | null): string {
  if (index === null) return "—";
  if (index < 0) return `+${Math.abs(index).toFixed(1)}`;
  return index.toFixed(1);
}
