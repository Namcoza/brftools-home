// The rules book: short plain-English notes per topic, in our own words, each
// pointing at the official text. Not a substitute for the Rules — a way in.
// Draft until reviewed by a qualified referee, like the scenarios.

import { ref } from "./scenarios/rules.ts";
import type { RuleRef, Topic } from "./types.ts";

export interface RulesBookPage {
  topic: Topic;
  summary: string;
  points: string[];
  refs: RuleRef[];
}

export const RULES_BOOK: RulesBookPage[] = [
  {
    topic: "tee",
    summary: "The teeing area is two club-lengths deep, behind the front edge of the tee markers.",
    points: [
      "You may stand outside the teeing area, but the ball must be inside it.",
      "Until you make a stroke, the ball isn’t in play: if it falls off the tee, re-tee it without penalty.",
      "Stroke play: playing from outside the teeing area is two strokes, and you replay from inside it.",
      "Match play: no penalty, but your opponent may make you replay.",
    ],
    refs: [ref("6.1"), ref("6.2")],
  },
  {
    topic: "general-play",
    summary: "Play the ball as it lies, play the course as you find it, and own up to your own breaches.",
    points: [
      "An accidental double hit counts as one stroke.",
      "If your ball accidentally hits you or your equipment, there’s no penalty.",
      "Mark the spot before lifting a ball to identify it; clean it only enough to identify it.",
      "Asking anyone except your partner or caddie for advice (like club choice) is a penalty. Distances and Rules are public information.",
      "Playing a wrong ball in stroke play is two strokes and must be corrected.",
    ],
    refs: [ref("7.3"), ref("10.1"), ref("10.2"), ref("11.1"), ref("6.3")],
  },
  {
    topic: "bunkers",
    summary: "You can move loose impediments, but you can’t test the sand or touch it with your club before the stroke.",
    points: [
      "No touching the sand with your club right in front of or behind the ball, in a practice swing, or in your backswing.",
      "Loose impediments and movable obstructions can be removed.",
      "Unplayable in a bunker: one stroke for options inside the bunker, two strokes to go back on the line outside it.",
    ],
    refs: [ref("12.1"), ref("12.2"), ref("19.3")],
  },
  {
    topic: "penalty-areas",
    summary: "Red or yellow, you may play it as it lies. Relief costs one stroke.",
    points: [
      "Yellow: replay from where you last played, or go back on the line from the hole through where the ball last crossed the edge.",
      "Red: the same two options, plus dropping within two club-lengths of where it crossed the edge, no nearer the hole.",
      "Inside the area you can ground your club and move loose impediments.",
      "You can’t take unplayable-ball relief in a penalty area.",
      "If it’s not known or virtually certain the ball is in the penalty area, and you can’t find it, it’s lost.",
    ],
    refs: [ref("17.1")],
  },
  {
    topic: "putting-green",
    summary: "On the green you can mark, lift and clean your ball, and repair almost any damage.",
    points: [
      "No penalty if your putt hits a flagstick left in the hole.",
      "Accidentally moving your ball or marker on the green is never a penalty: put it back.",
      "Once lifted and replaced, a ball moved by wind goes back to its spot.",
      "You can repair ball marks, spike marks and old hole plugs, but not natural imperfections.",
      "A ball on the wrong green must be moved: free relief is compulsory.",
    ],
    refs: [ref("13.1"), ref("13.2")],
  },
  {
    topic: "relief",
    summary: "Free relief starts from the nearest point of complete relief — nearest, not nicest.",
    points: [
      "Drop from knee height; the ball must stop in the relief area.",
      "Immovable obstructions (cart paths, sprinkler heads) give relief if they interfere with your ball, stance or swing — not just your line, except on the green.",
      "A ball embedded in its own pitch mark in the general area gets free relief.",
      "Back-on-the-line drops: the ball can finish up to a club-length from where it first lands, in any direction, but not nearer the hole than that spot.",
    ],
    refs: [ref("14.3"), ref("16.1"), ref("16.3")],
  },
  {
    topic: "lost-and-out",
    summary: "A lost or out-of-bounds ball costs stroke and distance: one stroke, and replay from where you last played.",
    points: [
      "You have three minutes to search.",
      "If your ball might be lost or out of bounds, play a provisional — and say the word “provisional”.",
      "A provisional can’t be used for a ball that’s in a penalty area.",
      "Dropping near where the ball went out for two strokes is only allowed if the Committee has adopted that Local Rule.",
    ],
    refs: [ref("18.1"), ref("18.2"), ref("18.3")],
  },
  {
    topic: "clubs-and-ball",
    summary: "Fourteen clubs at most, and devices can measure distance but not elevation.",
    points: [
      "Over fourteen clubs in stroke play: two strokes per hole of breach, maximum four.",
      "A club damaged during the round can be used, repaired, or (unless you damaged it through abuse) replaced.",
      "Rangefinders and GPS may measure distance and direction unless a Local Rule says otherwise. Measuring slope is a breach.",
    ],
    refs: [ref("4.1"), ref("4.3")],
  },
  {
    topic: "scoring",
    summary: "In stroke play you’re responsible for the score on each hole; the Committee handles handicaps.",
    points: [
      "Sign for a lower score than you took: disqualified. Higher: it stands.",
      "Your handicap doesn’t need to be on the card — that changed in 2023.",
      "In match play a conceded stroke can’t be refused or taken back.",
      "For your handicap record (not the competition), each hole is capped at net double bogey.",
    ],
    refs: [ref("3.2"), ref("3.3")],
  },
];
