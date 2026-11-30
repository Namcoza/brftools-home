// How an answer turns into a score on the card.
//
// Every hole is a par 3. The player's mark on the card follows golf
// convention: circle for birdie, square for bogey, double square for double.

export const HOLE_PAR = 3;

export type Confidence = "sure" | "think" | "guess";

/**
 * Rules holes reward knowing what you know.
 *   right + sure  → birdie (2)
 *   right         → par (3)
 *   wrong + guess → bogey (4)
 *   wrong         → bogey (4)
 *   wrong + sure  → double bogey (5)
 * With confidence scoring off: right = par, wrong = bogey.
 */
export function scoreRuleHole(correct: boolean, confidence: Confidence | null): number {
  if (confidence === null) return correct ? 3 : 4;
  if (correct) return confidence === "sure" ? 2 : 3;
  return confidence === "sure" ? 5 : 4;
}

/** Odds holes: how close was the guess to the published figure (percentage points)? */
export function scoreOddsHole(guess: number, actual: number): number {
  const miss = Math.abs(guess - actual);
  if (miss <= 3) return 2;
  if (miss <= 8) return 3;
  if (miss <= 15) return 4;
  return 5;
}

/**
 * Decision holes: picking the best option is par; anything within 0.03
 * expected strokes of the best also counts as par (the options are effectively
 * level). Clearly worse is a bogey.
 */
export function scoreDecisionHole(chosenExpected: number, bestExpected: number): number {
  return chosenExpected - bestExpected <= 0.03 ? 3 : 4;
}

/** A mulligan (rewarded ad, opt-in, once per round) replays a hole. Best result is par. */
export function applyMulligan(replayStrokes: number): number {
  return Math.max(replayStrokes, HOLE_PAR);
}

export type ScoreName = "eagle" | "birdie" | "par" | "bogey" | "double" | "worse";

export function scoreName(strokes: number, par = HOLE_PAR): ScoreName {
  const d = strokes - par;
  if (d <= -2) return "eagle";
  if (d === -1) return "birdie";
  if (d === 0) return "par";
  if (d === 1) return "bogey";
  if (d === 2) return "double";
  return "worse";
}

/** "E", "+3", "−2" — golf's way of writing a score against par. */
export function toPar(strokes: number, par: number): string {
  const d = strokes - par;
  if (d === 0) return "E";
  return d > 0 ? `+${d}` : `−${Math.abs(d)}`;
}
