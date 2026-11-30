import assert from "node:assert/strict";
import { test } from "node:test";
import { canOfferMulligan, decideAd } from "../src/ads/policy.ts";
import {
  completedRounds,
  inProgressRound,
  initialState,
  migrate,
  reducer,
  roundStrokes,
  type HoleResult,
  type ProgressState,
} from "../src/store/model.ts";

const T = "2026-12-01T10:00:00.000Z";
const hole = (scenarioId: string, strokes: number, correct = strokes <= 3): HoleResult => ({
  scenarioId,
  kind: "rule",
  answer: "a",
  confidence: null,
  strokes,
  correct,
  mulligan: false,
});

function started(holeIds = ["h1", "h2", "h3"]): ProgressState {
  return reducer(initialState(), {
    type: "startRound",
    round: { id: "r1", mode: "round", seed: 1, band: 10, startedAt: T, holeIds },
  });
}

test("a round completes when the last hole is answered", () => {
  let s = started();
  s = reducer(s, { type: "answerHole", roundId: "r1", result: hole("h1", 3), at: T });
  s = reducer(s, { type: "answerHole", roundId: "r1", result: hole("h2", 4), at: T });
  assert.equal(inProgressRound(s)?.results.length, 2);
  s = reducer(s, { type: "answerHole", roundId: "r1", result: hole("h3", 2), at: T });
  assert.equal(inProgressRound(s), null);
  const [done] = completedRounds(s);
  assert.equal(done?.status, "complete");
  assert.equal(roundStrokes(done!), 9);
  assert.equal(s.stats.h2?.lastCorrect, false);
});

test("answers must arrive in hole order and can't be duplicated", () => {
  let s = started();
  s = reducer(s, { type: "answerHole", roundId: "r1", result: hole("h2", 3), at: T });
  assert.equal(inProgressRound(s)?.results.length, 0);
  s = reducer(s, { type: "answerHole", roundId: "r1", result: hole("h1", 3), at: T });
  s = reducer(s, { type: "answerHole", roundId: "r1", result: hole("h1", 3), at: T });
  assert.equal(inProgressRound(s)?.results.length, 1);
});

test("a mulligan replaces the last hole once, capped at par", () => {
  let s = started();
  s = reducer(s, { type: "answerHole", roundId: "r1", result: hole("h1", 5), at: T });
  s = reducer(s, { type: "mulligan", roundId: "r1", result: hole("h1", 2), at: T });
  let r = inProgressRound(s)!;
  assert.equal(r.results[0]?.strokes, 3);
  assert.equal(r.results[0]?.mulligan, true);
  s = reducer(s, { type: "mulligan", roundId: "r1", result: hole("h1", 2), at: T });
  r = inProgressRound(s)!;
  assert.equal(r.mulliganUsed, true);
  assert.equal(r.results.length, 1);
});

test("retiring keeps the partial card but it doesn't count", () => {
  let s = started();
  s = reducer(s, { type: "answerHole", roundId: "r1", result: hole("h1", 3), at: T });
  s = reducer(s, { type: "retireRound", roundId: "r1", at: T });
  assert.equal(inProgressRound(s), null);
  assert.equal(completedRounds(s).length, 0);
  assert.equal(s.rounds[0]?.status, "retired");
});

test("starting a new round retires the unfinished one", () => {
  let s = started();
  s = reducer(s, { type: "startRound", round: { id: "r2", mode: "round", seed: 2, band: 10, startedAt: T, holeIds: ["x"] } });
  assert.equal(s.rounds.find((r) => r.id === "r1")?.status, "retired");
  assert.equal(inProgressRound(s)?.id, "r2");
});

test("daily streak counts consecutive days", () => {
  const day = (d: string, id: string, s: ProgressState) => {
    s = reducer(s, { type: "startRound", round: { id, mode: "daily", seed: 1, band: 10, startedAt: d, holeIds: ["d"] } });
    return reducer(s, { type: "answerHole", roundId: id, result: hole("d", 3), at: d });
  };
  let s = initialState();
  s = day("2026-12-01T09:00:00Z", "a", s);
  s = day("2026-12-02T09:00:00Z", "b", s);
  assert.equal(s.daily.streak, 2);
  s = day("2026-12-04T09:00:00Z", "c", s);
  assert.equal(s.daily.streak, 1);
});

test("unknown saved versions are discarded, not misread", () => {
  const bad = { ...initialState(), version: 99 };
  assert.deepEqual(migrate(bad), initialState());
});

test("ads never show during a round or before the grace period", () => {
  const base = { roundsCompleted: 5, inRound: false, mulliganUsedThisRound: false, adsRemoved: false, adsReady: true };
  assert.deepEqual(decideAd({ ...base, placement: "round-summary" }), { show: true, format: "native" });
  assert.equal(decideAd({ ...base, placement: "round-summary", inRound: true }).show, false);
  assert.equal(decideAd({ ...base, placement: "round-summary", roundsCompleted: 1 }).show, false);
  assert.equal(decideAd({ ...base, placement: "rules-page-footer", adsRemoved: true }).show, false);
});

test("mulligan: one per round, rewarded unless ads are removed", () => {
  const base = { roundsCompleted: 0, inRound: true, mulliganUsedThisRound: false, adsRemoved: false, adsReady: true };
  assert.deepEqual(decideAd({ ...base, placement: "mulligan-offer" }), { show: true, format: "rewarded" });
  assert.equal(decideAd({ ...base, placement: "mulligan-offer", mulliganUsedThisRound: true }).show, false);
  assert.equal(canOfferMulligan({ ...base, adsRemoved: true, adsReady: false }), true);
  assert.equal(canOfferMulligan({ ...base, adsReady: false }), false);
});
