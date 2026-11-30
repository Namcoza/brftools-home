// Creates a round and returns its id. Shared by the Clubhouse and the summary
// screen's "Play another".

import type { Dispatch } from "react";
import type { Scenario } from "../../content/types.ts";
import { buildRound, dailySeed } from "../../engine/round.ts";
import type { Action, ProgressState } from "../../store/model.ts";

export function newRoundId(now: Date): string {
  return `${now.getTime().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
}

export function startRound(state: ProgressState, dispatch: Dispatch<Action>, scenarios: Scenario[], now = new Date()): string | null {
  if (!state.profile) return null;
  const seed = Math.floor(Math.random() * 2 ** 31);
  const holeIds = buildRound(scenarios, { band: state.profile.band, holes: state.settings.roundLength, seed, stats: state.stats });
  if (holeIds.length === 0) return null;
  const id = newRoundId(now);
  dispatch({ type: "startRound", round: { id, mode: "round", seed, band: state.profile.band, startedAt: now.toISOString(), holeIds } });
  return id;
}

/** Today's hole: the same for everyone at the same band on the same date. */
export function startDaily(state: ProgressState, dispatch: Dispatch<Action>, scenarios: Scenario[], now = new Date()): string | null {
  if (!state.profile) return null;
  const today = now.toISOString().slice(0, 10);
  const id = `daily-${today}`;
  // Already started today and left part-way: resume it.
  if (state.rounds.some((r) => r.id === id && r.status === "in-progress")) return id;
  if (state.rounds.some((r) => r.id === id)) return null;
  const seed = dailySeed(today);
  const [holeId] = buildRound(scenarios, { band: state.profile.band, holes: 1, seed, stats: {} });
  if (!holeId) return null;
  dispatch({ type: "startRound", round: { id, mode: "daily", seed, band: state.profile.band, startedAt: now.toISOString(), holeIds: [holeId] } });
  return id;
}
