// Single entry point for content. The rest of the app never imports scenario
// files directly, so the release filter below can't be bypassed.

import { DECISION_SCENARIOS } from "./scenarios/decisions.ts";
import { ODDS_SCENARIOS } from "./scenarios/odds.ts";
import { RULE_SCENARIOS } from "./scenarios/rules.ts";
import type { Scenario, Topic } from "./types.ts";

export const ALL_SCENARIOS: Scenario[] = [...RULE_SCENARIOS, ...ODDS_SCENARIOS, ...DECISION_SCENARIOS];

/**
 * Content the app may show. Draft rules scenarios are hidden from release
 * builds until a qualified referee has reviewed them. `includeDrafts` is true
 * in development so the content can be played and checked.
 */
export function availableScenarios(includeDrafts: boolean): Scenario[] {
  return ALL_SCENARIOS.filter((s) => s.kind !== "rule" || includeDrafts || s.review === "reviewed");
}

export function scenarioById(id: string): Scenario | undefined {
  return ALL_SCENARIOS.find((s) => s.id === id);
}

export function topicsWithContent(scenarios: Scenario[]): Topic[] {
  return [...new Set(scenarios.map((s) => s.topic))];
}
