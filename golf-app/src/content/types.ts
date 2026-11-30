// Content model. Everything the player sees in a round is one of these.
// Pure types: no React Native imports, so the engine can be tested under Node.

/** The handicap levels our make-percentage data is published for. */
export const BANDS = [0, 5, 10, 15, 20, 25] as const;
export type HandicapBand = (typeof BANDS)[number];

/** Who a scenario is pitched at. Rounds are weighted towards the player's tier. */
export type Tier = "casual" | "club" | "competition";

export type Topic =
  | "tee"
  | "general-play"
  | "bunkers"
  | "penalty-areas"
  | "putting-green"
  | "relief"
  | "lost-and-out"
  | "clubs-and-ball"
  | "scoring"
  | "putting-odds"
  | "short-game-odds"
  | "course-management";

export type Format = "stroke" | "match";

/** A pointer to the official text. We link to it; we never reproduce it. */
export interface RuleRef {
  rule: string; // e.g. "17.1d"
  url: string;
}

/**
 * Editorial status. Only "reviewed" content ships in a release build: every
 * rules scenario must be checked by a qualified referee before launch.
 */
export type ReviewStatus = "draft" | "reviewed";

export interface Choice {
  id: string;
  text: string;
}

/** "What's the ruling?" — one correct answer. */
export interface RuleScenario {
  kind: "rule";
  id: string;
  topic: Topic;
  tier: Tier;
  title: string;
  situation: string;
  /** Assumed format when it changes the answer. Omit if the answer is the same in both. */
  format?: Format;
  choices: Choice[];
  answerId: string;
  explanation: string;
  refs: RuleRef[];
  review: ReviewStatus;
}

/** "What percentage of golfers at your level make this?" — answer comes from data. */
export interface OddsScenario {
  kind: "odds";
  id: string;
  topic: "putting-odds" | "short-game-odds";
  tier: Tier;
  title: string;
  situation: string;
  statKey: string;
  explanation: string;
}

/**
 * A leave after a shot, expressed in terms we have data for. Expected strokes
 * for each leave are computed per handicap band from the stats tables.
 */
export type Leave = { putt: string /* stat key of a putting make % */ };

export interface DecisionOption {
  id: string;
  text: string;
  /** Possible results of the option. Probabilities must sum to 1. */
  outcomes: { p: number; leave: Leave }[];
}

/** "Which play gives you the better expected score?" */
export interface DecisionScenario {
  kind: "decision";
  id: string;
  topic: "course-management";
  tier: Tier;
  title: string;
  situation: string;
  options: DecisionOption[];
  explanation: string;
  /** What the scenario assumes, shown with the answer. */
  assumptions: string[];
}

export type Scenario = RuleScenario | OddsScenario | DecisionScenario;
export type ScenarioKind = Scenario["kind"];

export const TOPIC_LABELS: Record<Topic, string> = {
  tee: "On the tee",
  "general-play": "Through the green",
  bunkers: "Bunkers",
  "penalty-areas": "Penalty areas",
  "putting-green": "On the green",
  relief: "Free relief",
  "lost-and-out": "Lost & out of bounds",
  "clubs-and-ball": "Clubs & ball",
  scoring: "Scoring & the card",
  "putting-odds": "Putting odds",
  "short-game-odds": "Short-game odds",
  "course-management": "Course management",
};
