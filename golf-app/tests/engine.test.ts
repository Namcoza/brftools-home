import assert from "node:assert/strict";
import { test } from "node:test";
import { DECISION_SCENARIOS } from "../src/content/scenarios/decisions.ts";
import { ALL_SCENARIOS } from "../src/content/index.ts";
import { bandFromIndex, bandFromTypicalScore } from "../src/engine/band.ts";
import { expectedPutts, rankOptions } from "../src/engine/decision.ts";
import { buildRound, choiceOrder, dailySeed } from "../src/engine/round.ts";
import { formatIndex, rulesIndex } from "../src/engine/rulesIndex.ts";
import { scoreDecisionHole, scoreOddsHole, scoreRuleHole, toPar } from "../src/engine/scoring.ts";

test("handicap index maps to the nearest published band, clamped to the data", () => {
  assert.equal(bandFromIndex(0), 0);
  assert.equal(bandFromIndex(-2), 0);
  assert.equal(bandFromIndex(7.4), 5);
  assert.equal(bandFromIndex(7.6), 10);
  assert.equal(bandFromIndex(18), 20);
  assert.equal(bandFromIndex(36), 25);
  assert.equal(bandFromTypicalScore("90-94"), 15);
});

test("rules holes reward calibrated confidence", () => {
  assert.equal(scoreRuleHole(true, "sure"), 2);
  assert.equal(scoreRuleHole(true, "guess"), 3);
  assert.equal(scoreRuleHole(false, "guess"), 4);
  assert.equal(scoreRuleHole(false, "sure"), 5);
  assert.equal(scoreRuleHole(true, null), 3);
  assert.equal(scoreRuleHole(false, null), 4);
});

test("odds holes score by distance from the published figure", () => {
  assert.equal(scoreOddsHole(65, 65), 2);
  assert.equal(scoreOddsHole(60, 65), 3);
  assert.equal(scoreOddsHole(50, 65), 4);
  assert.equal(scoreOddsHole(20, 65), 5);
});

test("decision holes: best or level option is par", () => {
  assert.equal(scoreDecisionHole(1.5, 1.5), 3);
  assert.equal(scoreDecisionHole(1.52, 1.5), 3);
  assert.equal(scoreDecisionHole(1.6, 1.5), 4);
});

test("expected putts follow the data", () => {
  // 10 handicap, 3–6 ft: 65% make → 1 + 0.35
  assert.ok(Math.abs(expectedPutts({ putt: "putt.3-6ft" }, 10) - 1.35) < 1e-9);
  assert.throws(() => expectedPutts({ putt: "putt.12-18ft" }, 10), /not reliable/);
});

test("the chip decision favours the aggressive play at 10 handicap", () => {
  const chip = DECISION_SCENARIOS.find((d) => d.id === "dec-chip-safe-or-aggressive");
  assert.ok(chip);
  const ranked = rankOptions(chip, 10);
  assert.equal(ranked[0]?.optionId, "aggressive");
});

test("rounds are deterministic, the right length, and without repeats", () => {
  const a = buildRound(ALL_SCENARIOS, { band: 10, holes: 9, seed: 42, stats: {} });
  const b = buildRound(ALL_SCENARIOS, { band: 10, holes: 9, seed: 42, stats: {} });
  assert.deepEqual(a, b);
  assert.equal(a.length, 9);
  assert.equal(new Set(a).size, 9);
});

test("a round mixes rules, odds and decision holes", () => {
  const ids = buildRound(ALL_SCENARIOS, { band: 15, holes: 9, seed: 7, stats: {} });
  const kinds = new Set(ids.map((id) => ALL_SCENARIOS.find((s) => s.id === id)?.kind));
  assert.ok(kinds.has("rule") && kinds.has("odds") && kinds.has("decision"));
});

test("holes you got wrong come back first", () => {
  const missed = "pa-yellow-lateral";
  const stats = { [missed]: { seen: 1, correct: 0, lastSeen: "2026-11-01T00:00:00Z", lastCorrect: false } };
  let appearances = 0;
  for (let seed = 1; seed <= 20; seed++) {
    if (buildRound(ALL_SCENARIOS, { band: 10, holes: 9, seed, stats }).includes(missed)) appearances++;
  }
  assert.ok(appearances === 20, `missed hole appeared in ${appearances}/20 rounds`);
});

test("odds holes are skipped where a band has no published figure", () => {
  // The up-and-down stat has no 25-handicap value.
  for (let seed = 1; seed <= 20; seed++) {
    const ids = buildRound(ALL_SCENARIOS, { band: 25, holes: 9, seed, stats: {} });
    assert.ok(!ids.includes("odds-updown-50"));
  }
});

test("topic filter restricts practice rounds", () => {
  const ids = buildRound(ALL_SCENARIOS, { band: 10, holes: 5, seed: 3, stats: {}, topics: ["bunkers"] });
  assert.ok(ids.length > 0);
  assert.ok(ids.every((id) => ALL_SCENARIOS.find((s) => s.id === id)?.topic === "bunkers"));
});

test("daily seed depends only on the date", () => {
  assert.equal(dailySeed("2026-12-01T08:00:00Z"), dailySeed("2026-12-01T21:00:00Z"));
  assert.notEqual(dailySeed("2026-12-01"), dailySeed("2026-12-02"));
});

test("choice order is stable per hole", () => {
  assert.deepEqual(choiceOrder(["a", "b", "c", "d"], 9, 2), choiceOrder(["a", "b", "c", "d"], 9, 2));
});

test("rules index: none before 3 rounds, best of recent after", () => {
  const r = (d: string, strokes: number) => ({ finishedAt: d, strokes, par: 27 });
  assert.equal(rulesIndex([r("2026-01-01", 30), r("2026-01-02", 29)]), null);
  assert.equal(rulesIndex([r("2026-01-01", 30), r("2026-01-02", 29), r("2026-01-03", 33)]), 2);
  assert.equal(formatIndex(-1.2), "+1.2");
  assert.equal(formatIndex(3), "3.0");
  assert.equal(formatIndex(null), "—");
});

test("score to par is written the golf way", () => {
  assert.equal(toPar(27, 27), "E");
  assert.equal(toPar(30, 27), "+3");
  assert.equal(toPar(25, 27), "−2");
});
