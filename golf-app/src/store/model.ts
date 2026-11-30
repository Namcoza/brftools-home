// Progress model and its reducer. Pure: no React, no storage. The React
// provider (ProgressProvider.tsx) wraps this and persists the state.

import type { HandicapBand, ScenarioKind } from "../content/types.ts";
import type { ScenarioStat } from "../engine/round.ts";
import { HOLE_PAR, type Confidence } from "../engine/scoring.ts";

export const STATE_VERSION = 1;

export interface Settings {
  /** Ask "how sure are you?" on rules holes (birdie/double bogey scoring). */
  confidenceScoring: boolean;
  haptics: boolean;
  roundLength: 9 | 18;
}

export interface Profile {
  band: HandicapBand;
  /** How the band was chosen: from a handicap index, or a typical score. */
  bandSource: "index" | "typical-score";
  createdAt: string;
}

export interface HoleResult {
  scenarioId: string;
  kind: ScenarioKind;
  /** Choice id for rule/decision holes, guessed percentage for odds holes. */
  answer: string | number;
  confidence: Confidence | null;
  strokes: number;
  correct: boolean;
  mulligan: boolean;
}

export type RoundStatus = "in-progress" | "complete" | "retired";

export interface Round {
  id: string;
  mode: "round" | "daily";
  seed: number;
  band: HandicapBand;
  startedAt: string;
  finishedAt: string | null;
  status: RoundStatus;
  holeIds: string[];
  results: HoleResult[];
  mulliganUsed: boolean;
}

export interface ProgressState {
  version: number;
  profile: Profile | null;
  settings: Settings;
  rounds: Round[];
  stats: Record<string, ScenarioStat>;
  daily: { lastDate: string | null; streak: number };
}

export const DEFAULT_SETTINGS: Settings = { confidenceScoring: true, haptics: true, roundLength: 9 };

export function initialState(): ProgressState {
  return {
    version: STATE_VERSION,
    profile: null,
    settings: DEFAULT_SETTINGS,
    rounds: [],
    stats: {},
    daily: { lastDate: null, streak: 0 },
  };
}

export type Action =
  | { type: "hydrate"; state: ProgressState }
  | { type: "setProfile"; profile: Profile }
  | { type: "updateSettings"; settings: Partial<Settings> }
  | { type: "startRound"; round: Omit<Round, "results" | "status" | "finishedAt" | "mulliganUsed"> }
  | { type: "answerHole"; roundId: string; result: HoleResult; at: string }
  | { type: "mulligan"; roundId: string; result: HoleResult; at: string }
  | { type: "retireRound"; roundId: string; at: string }
  | { type: "practiceAnswer"; scenarioId: string; correct: boolean; at: string }
  | { type: "reset" };

function bumpStat(stats: Record<string, ScenarioStat>, id: string, correct: boolean, at: string) {
  const prev = stats[id];
  return {
    ...stats,
    [id]: {
      seen: (prev?.seen ?? 0) + 1,
      correct: (prev?.correct ?? 0) + (correct ? 1 : 0),
      lastSeen: at,
      lastCorrect: correct,
    },
  };
}

function updateRound(state: ProgressState, id: string, fn: (r: Round) => Round): ProgressState {
  return { ...state, rounds: state.rounds.map((r) => (r.id === id ? fn(r) : r)) };
}

function dayBefore(isoDate: string): string {
  const d = new Date(`${isoDate.slice(0, 10)}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function reducer(state: ProgressState, action: Action): ProgressState {
  switch (action.type) {
    case "hydrate":
      return migrate(action.state);

    case "setProfile":
      return { ...state, profile: action.profile };

    case "updateSettings":
      return { ...state, settings: { ...state.settings, ...action.settings } };

    case "startRound": {
      // Only one round can be in progress; starting another retires the old one.
      const rounds = state.rounds.map((r) =>
        r.status === "in-progress" && r.mode === action.round.mode
          ? { ...r, status: "retired" as const, finishedAt: action.round.startedAt }
          : r,
      );
      const round: Round = { ...action.round, results: [], status: "in-progress", finishedAt: null, mulliganUsed: false };
      return { ...state, rounds: [round, ...rounds] };
    }

    case "answerHole": {
      const round = state.rounds.find((r) => r.id === action.roundId);
      if (!round || round.status !== "in-progress") return state;
      if (round.results.length >= round.holeIds.length) return state;
      if (round.holeIds[round.results.length] !== action.result.scenarioId) return state;
      const results = [...round.results, action.result];
      const done = results.length === round.holeIds.length;
      let next = updateRound(state, round.id, (r) => ({
        ...r,
        results,
        status: done ? "complete" : r.status,
        finishedAt: done ? action.at : null,
      }));
      next = { ...next, stats: bumpStat(next.stats, action.result.scenarioId, action.result.correct, action.at) };
      if (done && round.mode === "daily") {
        const today = action.at.slice(0, 10);
        const last = state.daily.lastDate;
        const streak = last === today ? state.daily.streak : last === dayBefore(today) ? state.daily.streak + 1 : 1;
        next = { ...next, daily: { lastDate: today, streak } };
      }
      return next;
    }

    case "mulligan": {
      // Replaces the most recent hole's result. Once per round.
      const round = state.rounds.find((r) => r.id === action.roundId);
      if (!round || round.mulliganUsed || round.results.length === 0) return state;
      const last = round.results[round.results.length - 1] as HoleResult;
      if (last.scenarioId !== action.result.scenarioId) return state;
      const replay: HoleResult = { ...action.result, mulligan: true, strokes: Math.max(action.result.strokes, HOLE_PAR) };
      return updateRound(state, round.id, (r) => ({
        ...r,
        mulliganUsed: true,
        results: [...r.results.slice(0, -1), replay],
      }));
    }

    case "retireRound":
      return updateRound(state, action.roundId, (r) =>
        r.status === "in-progress" ? { ...r, status: "retired", finishedAt: action.at } : r,
      );

    case "practiceAnswer":
      return { ...state, stats: bumpStat(state.stats, action.scenarioId, action.correct, action.at) };

    case "reset":
      return { ...initialState(), profile: state.profile, settings: state.settings };
  }
}

/** Upgrade older saved state. Add a case per version bump. */
export function migrate(saved: ProgressState): ProgressState {
  if (!saved || typeof saved !== "object") return initialState();
  if (saved.version === STATE_VERSION) {
    return { ...initialState(), ...saved, settings: { ...DEFAULT_SETTINGS, ...saved.settings } };
  }
  // Unknown or future version: keep nothing rather than misread it.
  return initialState();
}

// ── Selectors ───────────────────────────────────────────────────────────────

export function inProgressRound(state: ProgressState, mode: Round["mode"] = "round"): Round | null {
  return state.rounds.find((r) => r.status === "in-progress" && r.mode === mode) ?? null;
}

export function completedRounds(state: ProgressState): Round[] {
  return state.rounds.filter((r) => r.status === "complete" && r.mode === "round");
}

export function roundStrokes(r: Round): number {
  return r.results.reduce((s, h) => s + h.strokes, 0);
}

export function roundPar(r: Round): number {
  return r.results.length * HOLE_PAR;
}

export function topicAccuracy(state: ProgressState, ids: string[]): { seen: number; correct: number } {
  return ids.reduce(
    (acc, id) => {
      const s = state.stats[id];
      return s ? { seen: acc.seen + s.seen, correct: acc.correct + s.correct } : acc;
    },
    { seen: 0, correct: 0 },
  );
}
