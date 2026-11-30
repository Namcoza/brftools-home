import assert from "node:assert/strict";
import { test } from "node:test";
import { STATS, SOURCES, getStat, isUsable } from "../src/content/data/stats.ts";
import { ALL_SCENARIOS, availableScenarios } from "../src/content/index.ts";
import { BANDS } from "../src/content/types.ts";

test("scenario ids are unique", () => {
  const ids = ALL_SCENARIOS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("every rules scenario has a valid answer, distinct choices and a rule reference", () => {
  for (const s of ALL_SCENARIOS) {
    if (s.kind !== "rule") continue;
    assert.ok(s.choices.some((c) => c.id === s.answerId), `${s.id}: answer not among choices`);
    assert.equal(new Set(s.choices.map((c) => c.id)).size, s.choices.length, `${s.id}: duplicate choice id`);
    assert.ok(s.choices.length >= 2 && s.choices.length <= 4, `${s.id}: 2–4 choices`);
    assert.ok(s.refs.length > 0, `${s.id}: needs a rule reference`);
    for (const r of s.refs) assert.match(r.url, /^https:\/\//, `${s.id}: reference must link out`);
    assert.ok(s.explanation.length > 40, `${s.id}: explanation too short`);
  }
});

test("odds scenarios only use stats that exist and are reliable", () => {
  for (const s of ALL_SCENARIOS) {
    if (s.kind !== "odds") continue;
    assert.ok(isUsable(getStat(s.statKey)), `${s.id}: uses unreliable stat ${s.statKey}`);
  }
});

test("decision outcomes are probabilities that sum to 1 and use reliable stats", () => {
  for (const s of ALL_SCENARIOS) {
    if (s.kind !== "decision") continue;
    assert.ok(s.options.length >= 2);
    for (const o of s.options) {
      const total = o.outcomes.reduce((sum, x) => sum + x.p, 0);
      assert.ok(Math.abs(total - 1) < 1e-9, `${s.id}/${o.id}: outcomes sum to ${total}`);
      for (const x of o.outcomes) assert.ok(isUsable(getStat(x.leave.putt)), `${s.id}: unreliable stat`);
    }
    assert.ok(s.assumptions.length > 0, `${s.id}: must state its assumptions`);
  }
});

test("every stat cites a known source and only uses published bands", () => {
  for (const s of STATS) {
    assert.ok(SOURCES[s.sourceId], `${s.key}: unknown source ${s.sourceId}`);
    for (const k of Object.keys(s.values)) assert.ok((BANDS as readonly number[]).includes(Number(k)));
    for (const v of Object.values(s.values)) assert.ok(v >= 0 && v <= 100);
  }
});

test("release builds exclude draft rules content", () => {
  const release = availableScenarios(false);
  assert.ok(release.every((s) => s.kind !== "rule" || s.review === "reviewed"));
  assert.ok(availableScenarios(true).length >= release.length);
});
