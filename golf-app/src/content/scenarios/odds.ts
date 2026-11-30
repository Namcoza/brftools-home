// "Guess the odds" scenarios. The answer is not written here: it is read from
// src/content/data/stats.ts for the player’s handicap band, so the same
// question has a different answer for a 5 and a 20 handicap.

import type { OddsScenario } from "../types.ts";

export const ODDS_SCENARIOS: OddsScenario[] = [
  {
    kind: "odds",
    id: "odds-putt-0-3",
    topic: "putting-odds",
    tier: "casual",
    title: "The tap-in",
    situation: "A putt of under three feet. Out of 100, how many do golfers of your handicap hole?",
    statKey: "putt.0-3ft",
    explanation:
      "Even inside three feet, nobody is automatic. The gap between scratch and a 25 handicap is ten putts in every hundred — over a season, that’s a lot of strokes from tap-ins.",
  },
  {
    kind: "odds",
    id: "odds-putt-3-6",
    topic: "putting-odds",
    tier: "casual",
    title: "Knee-knocker",
    situation: "Three to six feet. Out of 100, how many do golfers of your handicap hole?",
    statKey: "putt.3-6ft",
    explanation:
      "This is where handicaps separate most on the green. Scratch golfers hole about three in four; 25 handicaps hole fewer than half.",
  },
  {
    kind: "odds",
    id: "odds-putt-6-9",
    topic: "putting-odds",
    tier: "club",
    title: "Makeable",
    situation: "Six to nine feet. Out of 100, how many do golfers of your handicap hole?",
    statKey: "putt.6-9ft",
    explanation:
      "Most golfers overestimate this one. Even scratch players hole only about half from this range.",
  },
  {
    kind: "odds",
    id: "odds-putt-9-12",
    topic: "putting-odds",
    tier: "club",
    title: "Ten-footer",
    situation: "Nine to twelve feet. Out of 100, how many do golfers of your handicap hole?",
    statKey: "putt.9-12ft",
    explanation:
      "From ten feet, a scratch golfer holes about one in three, and a 20 handicap fewer than one in five. Missing from here is normal.",
  },
  {
    kind: "odds",
    id: "odds-putt-18-24",
    topic: "putting-odds",
    tier: "club",
    title: "Twenty feet",
    situation: "Eighteen to twenty-four feet. Out of 100, how many do golfers of your handicap hole?",
    statKey: "putt.18-24ft",
    explanation:
      "Beyond about 18 feet, handicap barely matters for holing out — the job is to leave it close. Speed matters more than line.",
  },
  {
    kind: "odds",
    id: "odds-updown-50",
    topic: "short-game-odds",
    tier: "club",
    title: "Up and down",
    situation:
      "Your ball is somewhere inside 50 yards of the hole, off the green. Out of 100 times, how often do golfers of your handicap get up and down in two?",
    statKey: "updown.inside-50y",
    explanation:
      "Scratch golfers get up and down about half the time from inside 50 yards. For most club golfers it’s closer to one in three — a bogey from here is not a disaster.",
  },
];
