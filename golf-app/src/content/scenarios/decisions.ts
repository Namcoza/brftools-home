// "Which play?" scenarios. Each option’s outcomes are hypothetical leaves
// stated in the scenario; the expected strokes for each leave come from the
// putting data for the player’s band. Only "high" or "medium" confidence stats
// may be used here (enforced by tests).

import type { DecisionScenario } from "../types.ts";

export const DECISION_SCENARIOS: DecisionScenario[] = [
  {
    kind: "decision",
    id: "dec-chip-safe-or-aggressive",
    topic: "course-management",
    tier: "club",
    title: "Safe chip or go at it?",
    situation:
      "You’re just off the green. A safe chip leaves you about 7 feet every time. An aggressive chip leaves you 4 feet half the time and 10 feet the other half. Which gives golfers of your handicap the lower expected score from here?",
    options: [
      { id: "safe", text: "Safe chip to ~7 ft", outcomes: [{ p: 1, leave: { putt: "putt.6-9ft" } }] },
      {
        id: "aggressive",
        text: "Aggressive: 4 ft or 10 ft",
        outcomes: [
          { p: 0.5, leave: { putt: "putt.3-6ft" } },
          { p: 0.5, leave: { putt: "putt.9-12ft" } },
        ],
      },
    ],
    explanation:
      "Short putts are worth so much more than medium ones that a 50/50 shot at a 4-footer can beat a guaranteed 7-footer. Check how close the two options are at your level.",
    assumptions: [
      "A missed putt from inside 12 feet is holed with the next putt (three-putts from this range are rare for most golfers).",
      "The chip itself never fails. In reality, an aggressive chip also carries more risk of a duff or a big miss.",
    ],
  },
  {
    kind: "decision",
    id: "dec-lag-leave",
    topic: "course-management",
    tier: "casual",
    title: "Where to leave the lag",
    situation:
      "You have a long putt. Option one: die it at the hole, which leaves you inside 3 feet 40% of the time and 3–6 feet 60% of the time. Option two: charge it, which leaves 3–6 feet 30% of the time and 9–12 feet 70% of the time. Ignore holing the first putt. Which leaves you fewer expected putts to finish?",
    options: [
      {
        id: "die",
        text: "Die it at the hole",
        outcomes: [
          { p: 0.4, leave: { putt: "putt.0-3ft" } },
          { p: 0.6, leave: { putt: "putt.3-6ft" } },
        ],
      },
      {
        id: "charge",
        text: "Charge it",
        outcomes: [
          { p: 0.3, leave: { putt: "putt.3-6ft" } },
          { p: 0.7, leave: { putt: "putt.9-12ft" } },
        ],
      },
    ],
    explanation:
      "Leaving the second putt short makes a bigger difference than the slim extra chance of holing a charged first putt. From long range, handicaps barely differ in holing out; they differ a lot in what they leave.",
    assumptions: [
      "Expected strokes are counted from the second putt onwards.",
      "A missed second putt is holed with the next one.",
    ],
  },
];
