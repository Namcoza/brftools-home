// "What’s the ruling?" scenarios, written against the 2023 Rules of Golf
// (in force until the next edition, due 1 January 2028).
//
// All wording is our own. We cite rule numbers and link to the official text;
// we never copy it (the Rules are © R&A Rules Limited / USGA).
//
// Every item is "draft" until a qualified referee has checked it. Release
// builds only include "reviewed" items (see src/content/index.ts).

import type { RuleRef, RuleScenario } from "../types.ts";

/** Link to the R&A’s online text for the parent rule. */
export function ref(rule: string): RuleRef {
  const parent = rule.split(".")[0];
  return { rule, url: `https://www.randa.org/rog/the-rules-of-golf/rule-${parent}` };
}

export const RULE_SCENARIOS: RuleScenario[] = [
  // ── Penalty areas ─────────────────────────────────────────────────────────
  {
    kind: "rule",
    id: "pa-red-not-an-option",
    topic: "penalty-areas",
    tier: "casual",
    title: "Into the red",
    situation:
      "Your approach clears the red stakes and finishes in the water. There is no Local Rule in play. Which of these is NOT one of your options?",
    choices: [
      { id: "a", text: "Play it as it lies from the water, no penalty" },
      { id: "b", text: "Drop within two club-lengths of where it last crossed the edge, one stroke" },
      { id: "c", text: "Drop on the far side of the water, the same distance from the hole, one stroke" },
      { id: "d", text: "Go back as far as you like on the line from the hole through where it crossed, one stroke" },
    ],
    answerId: "c",
    explanation:
      "Opposite-side relief went out of the main Rules in 2019. It only exists if the Committee has brought in a Local Rule for it. Playing it as it lies, lateral relief (red only) and back-on-the-line relief are all open to you, as is replaying from where you last played.",
    refs: [ref("17.1d"), ref("17.1b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "pa-yellow-lateral",
    topic: "penalty-areas",
    tier: "casual",
    title: "Yellow stakes",
    situation:
      "Your tee shot rolls into a pond marked with yellow stakes. Your playing partner tells you to drop within two club-lengths of where it went in. Are they right?",
    choices: [
      { id: "a", text: "Yes, for one penalty stroke" },
      { id: "b", text: "Yes, with no penalty if you can see the ball" },
      { id: "c", text: "No. Yellow gives you stroke-and-distance or back-on-the-line only" },
      { id: "d", text: "No. You must replay from the tee with no other choice" },
    ],
    answerId: "c",
    explanation:
      "Two-club-length lateral relief is only for red penalty areas. From yellow you can replay from where you last played, or drop back on the line from the hole through the point where the ball last crossed the edge. Both cost one stroke. Getting this wrong is one of the most common club-golf breaches: playing from a wrong place.",
    refs: [ref("17.1d")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "pa-ground-club",
    topic: "penalty-areas",
    tier: "club",
    title: "Dry ditch",
    situation:
      "Your ball sits up nicely in a dry ditch marked as a red penalty area. You want to rest your club on the ground behind it and flick away a leaf beside it. What’s the ruling?",
    choices: [
      { id: "a", text: "Both are fine, no penalty" },
      { id: "b", text: "Grounding the club is a penalty; moving the leaf is fine" },
      { id: "c", text: "Moving the leaf is a penalty; grounding the club is fine" },
      { id: "d", text: "Both are penalties" },
    ],
    answerId: "a",
    explanation:
      "Since 2019 you play from a penalty area under the same rules as the general area. You may ground your club, take practice swings that touch the ground and remove loose impediments, as long as you don’t improve the conditions for your stroke in other ways.",
    refs: [ref("17.1b"), ref("15.1")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "pa-unplayable",
    topic: "penalty-areas",
    tier: "club",
    title: "Bush in the hazard",
    situation:
      "Your ball is in a red penalty area, tangled under a thorn bush. Can you declare it unplayable?",
    choices: [
      { id: "a", text: "Yes, and take unplayable-ball relief for one stroke" },
      { id: "b", text: "Yes, but it costs two strokes inside a penalty area" },
      { id: "c", text: "No. Play it as it lies or take penalty-area relief" },
      { id: "d", text: "No. You must replay from where you last played" },
    ],
    answerId: "c",
    explanation:
      "Unplayable-ball relief is not available in a penalty area. Your options are to play it, or take the penalty-area relief options for one stroke (which, for red, include lateral relief).",
    refs: [ref("19.1"), ref("17.1d")],
    review: "draft",
  },

  // ── Bunkers ──────────────────────────────────────────────────────────────
  {
    kind: "rule",
    id: "bk-loose-impediment",
    topic: "bunkers",
    tier: "casual",
    title: "Pine cone in the sand",
    situation:
      "In a greenside bunker, a pine cone sits next to your ball. You pick it up carefully and the ball doesn’t move. Penalty?",
    choices: [
      { id: "a", text: "No penalty" },
      { id: "b", text: "One stroke" },
      { id: "c", text: "Two strokes (general penalty)" },
      { id: "d", text: "No penalty only if you replace the pine cone" },
    ],
    answerId: "a",
    explanation:
      "Loose impediments can be removed in a bunker. If removing one makes your ball move, that is a one-stroke penalty and the ball goes back. What you still can’t do is touch the sand with your hand or club to test it, or in a practice swing or backswing.",
    refs: [ref("12.2a"), ref("15.1")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "bk-practice-swing",
    topic: "bunkers",
    tier: "casual",
    title: "Brushing the sand",
    situation:
      "Standing in a fairway bunker, you take a practice swing and your club brushes the sand. Penalty?",
    choices: [
      { id: "a", text: "No penalty, it was only a practice swing" },
      { id: "b", text: "One stroke" },
      { id: "c", text: "Two strokes in stroke play, loss of hole in match play" },
      { id: "d", text: "No penalty in a fairway bunker; penalty in a greenside one" },
    ],
    answerId: "c",
    explanation:
      "Touching the sand in a practice swing or in your backswing is the general penalty: two strokes in stroke play, loss of the hole in match play. All bunkers are treated the same.",
    refs: [ref("12.2b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "bk-unplayable-outside",
    topic: "bunkers",
    tier: "club",
    title: "Plugged under the lip",
    situation:
      "Your ball is buried under the face of a bunker and you declare it unplayable. Can you take your drop outside the bunker?",
    choices: [
      { id: "a", text: "Yes: back on the line outside the bunker, for two penalty strokes in total" },
      { id: "b", text: "Yes: anywhere behind the bunker, for one penalty stroke" },
      { id: "c", text: "No: every unplayable option must be inside the bunker" },
      { id: "d", text: "Yes: within two club-lengths outside the bunker, for one stroke" },
    ],
    answerId: "a",
    explanation:
      "From a bunker you can replay from where you last played (one stroke), use back-on-the-line or lateral relief inside the bunker (one stroke), or use back-on-the-line relief outside the bunker for a total of two penalty strokes.",
    refs: [ref("19.3")],
    review: "draft",
  },

  // ── On the green ─────────────────────────────────────────────────────────
  {
    kind: "rule",
    id: "pg-flagstick",
    topic: "putting-green",
    tier: "casual",
    title: "Flag in",
    situation:
      "You putt from the green with the flagstick left in. The ball hits the flagstick and drops. What’s the score?",
    choices: [
      { id: "a", text: "Holed, no penalty" },
      { id: "b", text: "Two-stroke penalty, then the ball is holed" },
      { id: "c", text: "Two-stroke penalty and you replay the putt" },
      { id: "d", text: "No penalty but you must replay the putt" },
    ],
    answerId: "a",
    explanation:
      "Since 2019 there is no penalty for hitting a flagstick left in the hole, wherever you play from. If the ball comes to rest against it with any part below the surface of the green, it counts as holed.",
    refs: [ref("13.2a")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "pg-wind-after-replace",
    topic: "putting-green",
    tier: "club",
    title: "Gust on the green",
    situation:
      "You mark, lift and replace your ball on the green. Before you putt, a gust blows it ten feet away. What now?",
    choices: [
      { id: "a", text: "Play it from where it stopped" },
      { id: "b", text: "Replace it on its original spot, no penalty" },
      { id: "c", text: "Replace it, one-stroke penalty" },
      { id: "d", text: "Play it from where it stopped, one-stroke penalty" },
    ],
    answerId: "b",
    explanation:
      "Once your ball has been lifted and replaced on the green, it goes back to its spot if wind or any natural force moves it. If you had not yet lifted and replaced it, you would play it from where it ended up.",
    refs: [ref("13.1d"), ref("9.3")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "pg-spike-marks",
    topic: "putting-green",
    tier: "casual",
    title: "Spike marks",
    situation: "There are spike marks on your line on the green. Can you repair them before you putt?",
    choices: [
      { id: "a", text: "Yes, along with ball marks and other damage" },
      { id: "b", text: "No, only pitch marks may be repaired" },
      { id: "c", text: "Only after everyone in the group has putted" },
      { id: "d", text: "Only if they’re more than a club-length from the hole" },
    ],
    answerId: "a",
    explanation:
      "You may repair almost any damage on the green, including spike marks, ball marks and old hole plugs. You may not repair natural surface imperfections such as aeration holes or uneven grass growth.",
    refs: [ref("13.1c")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "pg-accidental-move",
    topic: "putting-green",
    tier: "casual",
    title: "Knocked it with the putter",
    situation:
      "Lining up your putt, you accidentally knock your ball an inch with the putter head. What’s the ruling?",
    choices: [
      { id: "a", text: "One-stroke penalty, play it from the new spot" },
      { id: "b", text: "One-stroke penalty, replace it" },
      { id: "c", text: "No penalty, replace it" },
      { id: "d", text: "No penalty, play it from the new spot" },
    ],
    answerId: "c",
    explanation:
      "Accidentally moving your ball on the green is never a penalty. Put it back on its original spot.",
    refs: [ref("13.1d")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "pg-wrong-green",
    topic: "putting-green",
    tier: "club",
    title: "Wrong green",
    situation:
      "A wild approach finishes on the green of a different hole. Can you just play it from there?",
    choices: [
      { id: "a", text: "Yes, but only with a putter" },
      { id: "b", text: "No. You must take free relief off that green" },
      { id: "c", text: "No. You must take relief for one penalty stroke" },
      { id: "d", text: "Yes, if the greenkeeper is not nearby" },
    ],
    answerId: "b",
    explanation:
      "Relief from a wrong green is compulsory and free: drop within one club-length of the nearest point of complete relief. Your stance counts too — if you would have to stand on the wrong green, you take relief. Playing it from there is the general penalty.",
    refs: [ref("13.1f")],
    review: "draft",
  },

  // ── Through the green ────────────────────────────────────────────────────
  {
    kind: "rule",
    id: "gp-double-hit",
    topic: "general-play",
    tier: "casual",
    title: "Double hit",
    situation:
      "Chipping from thick grass, your club strikes the ball twice in one swing. How many strokes is that?",
    choices: [
      { id: "a", text: "One stroke, no penalty" },
      { id: "b", text: "Two strokes" },
      { id: "c", text: "One stroke plus a one-stroke penalty" },
      { id: "d", text: "Replay the chip, no penalty" },
    ],
    answerId: "a",
    explanation: "Since 2019 an accidental double hit counts as just the one stroke. No penalty.",
    refs: [ref("10.1a")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "gp-embedded-rough",
    topic: "relief",
    tier: "casual",
    title: "Plugged in the rough",
    situation: "After a wet week, your ball plugs in its own pitch mark in the rough. Free relief?",
    choices: [
      { id: "a", text: "No, embedded relief is for the fairway only" },
      { id: "b", text: "Yes, drop within one club-length of the spot right behind the ball" },
      { id: "c", text: "Yes, but it costs one stroke in the rough" },
      { id: "d", text: "Only if ‘preferred lies’ are in operation" },
    ],
    answerId: "b",
    explanation:
      "Free embedded-ball relief applies anywhere in the general area (fairway or rough), not just on closely mown areas. Drop within one club-length of the spot right behind where it plugged, no nearer the hole. It doesn’t apply in a bunker, or in sand in an area that isn’t cut to fairway height.",
    refs: [ref("16.3")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "gp-ball-hits-you",
    topic: "general-play",
    tier: "casual",
    title: "Off the bank and back",
    situation:
      "You play from the bottom of a steep bank. The ball rebounds and hits you on the foot. Penalty?",
    choices: [
      { id: "a", text: "No penalty, play it as it lies" },
      { id: "b", text: "One stroke" },
      { id: "c", text: "Two strokes" },
      { id: "d", text: "No penalty, but you replay the stroke" },
    ],
    answerId: "a",
    explanation:
      "If your ball accidentally hits you, your equipment or your caddie, there is no penalty. Play it from where it comes to rest.",
    refs: [ref("11.1a")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "gp-identify-mark",
    topic: "general-play",
    tier: "club",
    title: "Is it mine?",
    situation:
      "You find a ball in deep rough. To check it’s yours you lift it, but you forget to mark its spot first. Penalty?",
    choices: [
      { id: "a", text: "No penalty if it’s your ball" },
      { id: "b", text: "One stroke" },
      { id: "c", text: "Two strokes" },
      { id: "d", text: "No penalty, but you must drop it rather than place it" },
    ],
    answerId: "b",
    explanation:
      "You may lift a ball to identify it, but you must mark the spot first and clean it only as much as you need to identify it. Lifting without marking costs one stroke, and the ball must be replaced.",
    refs: [ref("7.3")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "gp-search-move",
    topic: "general-play",
    tier: "casual",
    title: "Stepped on it",
    situation:
      "Searching for your ball in long grass, you accidentally kick it. What’s the ruling?",
    choices: [
      { id: "a", text: "One-stroke penalty, replace it" },
      { id: "b", text: "No penalty, replace it" },
      { id: "c", text: "No penalty, play it from where it stopped" },
      { id: "d", text: "Two strokes, replace it" },
    ],
    answerId: "b",
    explanation:
      "Accidentally moving your ball while searching for it is not a penalty. Replace it on its original spot (estimate the spot if you don’t know it).",
    refs: [ref("7.4")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "gp-wrong-ball",
    topic: "general-play",
    tier: "casual",
    title: "Same brand, different ball",
    situation:
      "In a stroke play competition you hit a ball from the rough, then realise it isn’t yours. What happens?",
    choices: [
      { id: "a", text: "Two-stroke penalty, and you must go back and play your own ball" },
      { id: "b", text: "Two-stroke penalty, carry on with the ball you hit" },
      { id: "c", text: "No penalty if it was an honest mistake" },
      { id: "d", text: "Disqualification" },
    ],
    answerId: "a",
    explanation:
      "Playing a wrong ball in stroke play is two strokes, and the stroke with the wrong ball doesn’t count. You must correct it by playing your own ball before teeing off on the next hole, or you are disqualified. In match play it’s loss of hole.",
    refs: [ref("6.3c")],
    review: "draft",
  },

  // ── Free relief ──────────────────────────────────────────────────────────
  {
    kind: "rule",
    id: "rl-cart-path-nearest",
    topic: "relief",
    tier: "casual",
    title: "Nearest, not nicest",
    situation:
      "Your ball stops on a cart path. The nearest point where you’d be completely clear of the path is in thick rough to the left. The fairway is to the right, a bit further away. Where do you drop?",
    choices: [
      { id: "a", text: "On the fairway side, since it’s a free drop" },
      { id: "b", text: "Within one club-length of the nearest point of complete relief, even though it’s rough" },
      { id: "c", text: "Within two club-lengths, on either side" },
      { id: "d", text: "Anywhere level with the ball, no nearer the hole" },
    ],
    answerId: "b",
    explanation:
      "Free relief starts from the nearest point of complete relief, which is about where your ball and stance are clear — not the best spot. Many golfers pick the nicer side, which means playing from a wrong place.",
    refs: [ref("16.1b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "rl-path-on-line",
    topic: "relief",
    tier: "club",
    title: "Path in the way",
    situation:
      "Your ball is in light rough. A cart path crosses your line about twenty yards ahead but doesn’t touch your ball, stance or swing. Free relief?",
    choices: [
      { id: "a", text: "Yes, it’s on your line of play" },
      { id: "b", text: "No. Interference with your line alone doesn’t count" },
      { id: "c", text: "Yes, but only if the ball would hit the path" },
      { id: "d", text: "Yes, for one penalty stroke" },
    ],
    answerId: "b",
    explanation:
      "For an immovable obstruction you only get free relief when it interferes with your ball, your stance or your area of intended swing. (On the putting green, interference with your line of play also counts.)",
    refs: [ref("16.1a")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "rl-drop-height",
    topic: "relief",
    tier: "casual",
    title: "How high?",
    situation: "You’re taking a drop. From what height must you let go of the ball?",
    choices: [
      { id: "a", text: "Shoulder height" },
      { id: "b", text: "Knee height" },
      { id: "c", text: "Any height, as long as you don’t throw it" },
      { id: "d", text: "Waist height" },
    ],
    answerId: "b",
    explanation:
      "Drop straight down from knee height, without throwing, spinning or rolling it. The ball must come to rest in the relief area. If you drop it the wrong way and play it without correcting the mistake, it’s a one-stroke penalty.",
    refs: [ref("14.3b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "rl-back-on-line-2023",
    topic: "relief",
    tier: "competition",
    title: "Back on the line",
    situation:
      "Taking back-on-the-line relief, you drop on the line and the ball rolls. Where must it come to rest?",
    choices: [
      { id: "a", text: "Exactly on the line, or re-drop" },
      { id: "b", text: "Within one club-length of where it first touched the ground, in any direction, but not nearer the hole than that spot" },
      { id: "c", text: "Within two club-lengths of where it first touched the ground" },
      { id: "d", text: "Anywhere, as long as it’s not nearer the hole than where it crossed the edge" },
    ],
    answerId: "b",
    explanation:
      "Since 2023, the spot where the dropped ball first touches the ground sets a relief area of one club-length around it, not nearer the hole than that spot. The ball doesn’t have to stay on the line.",
    refs: [ref("14.3"), ref("17.1d"), ref("19.2")],
    review: "draft",
  },

  // ── Lost & out of bounds ─────────────────────────────────────────────────
  {
    kind: "rule",
    id: "lo-search-time",
    topic: "lost-and-out",
    tier: "casual",
    title: "The clock’s running",
    situation: "How long do you have to search before a ball is lost?",
    choices: [
      { id: "a", text: "Two minutes" },
      { id: "b", text: "Three minutes" },
      { id: "c", text: "Five minutes" },
      { id: "d", text: "As long as the group behind isn’t waiting" },
    ],
    answerId: "b",
    explanation: "Three minutes from when you (or your caddie) start searching. It came down from five in 2019.",
    refs: [ref("18.2a")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "lo-provisional-words",
    topic: "lost-and-out",
    tier: "club",
    title: "“I’ll hit another”",
    situation:
      "Your drive heads for deep trees. You say “I’ll just hit another one” and tee up. Your first ball is then found in bounds. Which ball is in play?",
    choices: [
      { id: "a", text: "The first ball, because it was found" },
      { id: "b", text: "The second ball, under stroke and distance" },
      { id: "c", text: "Your choice" },
      { id: "d", text: "The first ball, with a one-stroke penalty" },
    ],
    answerId: "b",
    explanation:
      "To play a provisional you must say so, using the word “provisional” or making it otherwise clear. “I’ll hit another” doesn’t do that, so the second ball is in play under stroke and distance and the first is lost, even if you find it.",
    refs: [ref("18.3b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "lo-provisional-penalty-area",
    topic: "lost-and-out",
    tier: "competition",
    title: "Found in the hazard",
    situation:
      "You played a provisional in case your tee shot was lost. Your original is then found within three minutes, inside a red penalty area. What now?",
    choices: [
      { id: "a", text: "You may choose to continue with the provisional" },
      { id: "b", text: "You must abandon the provisional and play the original or take penalty-area relief" },
      { id: "c", text: "The provisional is in play because the original is in a penalty area" },
      { id: "d", text: "Play both and use the better score" },
    ],
    answerId: "b",
    explanation:
      "A provisional only covers a ball that might be lost outside a penalty area or out of bounds. Once the original is found in a penalty area, the provisional must be abandoned.",
    refs: [ref("18.3c")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "lo-ob-local-rule",
    topic: "lost-and-out",
    tier: "competition",
    title: "Out of bounds in the medal",
    situation:
      "In a club medal with no special Local Rule, your drive goes out of bounds. A friend says you can drop near where it went out for two strokes. Can you?",
    choices: [
      { id: "a", text: "Yes, that’s the standard rule since 2019" },
      { id: "b", text: "No. Without that Local Rule you must play again from the tee, hitting three" },
      { id: "c", text: "Yes, but only in a medal" },
      { id: "d", text: "No. You drop where it went out, hitting three" },
    ],
    answerId: "b",
    explanation:
      "The two-stroke alternative to stroke and distance is a Model Local Rule (E-5). It only applies if the Committee has adopted it, and it’s not intended for higher-level competitions. Otherwise it’s stroke and distance: back to the tee, playing your third.",
    refs: [ref("18.2b")],
    review: "draft",
  },

  // ── Tee ──────────────────────────────────────────────────────────────────
  {
    kind: "rule",
    id: "tee-falls-off",
    topic: "tee",
    tier: "casual",
    title: "Off the peg",
    situation: "Addressing your drive, you nudge the ball and it falls off the tee. Penalty?",
    choices: [
      { id: "a", text: "One stroke" },
      { id: "b", text: "No penalty, re-tee it" },
      { id: "c", text: "No penalty, but you must play it from the ground" },
      { id: "d", text: "It counts as a stroke" },
    ],
    answerId: "b",
    explanation:
      "Before you’ve made a stroke, your ball isn’t in play. Re-tee it with no penalty. (A swing that misses it completely does count as a stroke.)",
    refs: [ref("6.2b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "tee-in-front",
    topic: "tee",
    tier: "club",
    format: "stroke",
    title: "Ahead of the markers",
    situation:
      "In stroke play you tee off from a few inches in front of the tee markers. The ball finishes in the fairway. What’s the ruling?",
    choices: [
      { id: "a", text: "No penalty; it’s only a few inches" },
      { id: "b", text: "Two strokes, and you must replay from inside the teeing area" },
      { id: "c", text: "Two strokes, play the ball in the fairway" },
      { id: "d", text: "Your opponent may make you replay it, no penalty" },
    ],
    answerId: "b",
    explanation:
      "Playing from outside the teeing area in stroke play is two strokes, and you must correct it by playing from inside the teeing area (your third stroke). In match play there’s no penalty, but your opponent may cancel the stroke and make you replay it.",
    refs: [ref("6.1b")],
    review: "draft",
  },

  // ── Clubs & ball ─────────────────────────────────────────────────────────
  {
    kind: "rule",
    id: "eq-damaged-driver",
    topic: "clubs-and-ball",
    tier: "club",
    title: "Cracked driver",
    situation:
      "Your driver head cracks on a normal tee shot. You have a spare in the car. Can you replace it?",
    choices: [
      { id: "a", text: "No, you must finish with thirteen clubs" },
      { id: "b", text: "Yes, as long as you didn’t damage it through abuse and don’t unreasonably delay play" },
      { id: "c", text: "Yes, but with a two-stroke penalty" },
      { id: "d", text: "Only at the halfway point" },
    ],
    answerId: "b",
    explanation:
      "Since 2023 you may replace a club damaged during the round, unless you damaged it through abuse. You can’t borrow from anyone else playing on the course. Whatever the cause, you may also keep using the damaged club or have it repaired.",
    refs: [ref("4.1a")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "eq-fifteen-clubs",
    topic: "clubs-and-ball",
    tier: "competition",
    format: "stroke",
    title: "Fifteen in the bag",
    situation:
      "In stroke play, while playing the 3rd hole, you notice you have fifteen clubs. What’s the penalty?",
    choices: [
      { id: "a", text: "Disqualification" },
      { id: "b", text: "Two strokes" },
      { id: "c", text: "Four strokes: two for each hole in breach, capped at four" },
      { id: "d", text: "Six strokes: two for each hole played" },
    ],
    answerId: "c",
    explanation:
      "It’s two strokes per hole where the breach happened, with a maximum of four in a round. You must also declare the extra club out of play straight away. In match play the match score is adjusted by a hole per hole of breach, maximum two.",
    refs: [ref("4.1b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "eq-slope-rangefinder",
    topic: "clubs-and-ball",
    tier: "competition",
    title: "Slope on",
    situation:
      "There’s no Local Rule about devices. In a club competition, can you use your rangefinder with the slope function switched on?",
    choices: [
      { id: "a", text: "Yes, any rangefinder is allowed" },
      { id: "b", text: "Distance is fine; measuring elevation change is not" },
      { id: "c", text: "No rangefinders at all in competitions" },
      { id: "d", text: "Yes, but only on par 3s" },
    ],
    answerId: "b",
    explanation:
      "The Rules allow devices that measure distance and direction. Using one to measure elevation changes during a round is a breach: the general penalty for the first breach and disqualification for a second. A Committee can also ban distance-measuring devices completely by Local Rule.",
    refs: [ref("4.3a")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "eq-advice-club",
    topic: "general-play",
    tier: "club",
    format: "stroke",
    title: "What did you hit?",
    situation:
      "In a stroke play competition, you ask a fellow competitor in your group which club they just hit to the par 3. What’s the ruling?",
    choices: [
      { id: "a", text: "No penalty, it’s just conversation" },
      { id: "b", text: "Two strokes for asking" },
      { id: "c", text: "Only they are penalised if they answer" },
      { id: "d", text: "No penalty unless they’re your partner" },
    ],
    answerId: "b",
    explanation:
      "Asking for advice (such as club choice) from anyone other than your partner or your caddies is the general penalty. Asking for public information — distances, where a hazard is, what the Rules say — is fine. They would also be penalised if they answered.",
    refs: [ref("10.2a")],
    review: "draft",
  },

  // ── Scoring & the card ───────────────────────────────────────────────────
  {
    kind: "rule",
    id: "sc-low-score",
    topic: "scoring",
    tier: "competition",
    format: "stroke",
    title: "Signed for a four",
    situation:
      "You return your card in a stroke play competition showing a 4 on the 7th. You actually took 5. What happens?",
    choices: [
      { id: "a", text: "The 5 is corrected, two-stroke penalty" },
      { id: "b", text: "Disqualification" },
      { id: "c", text: "The 4 stands" },
      { id: "d", text: "The 5 is corrected, no penalty" },
    ],
    answerId: "b",
    explanation:
      "Returning a hole score lower than you actually took is disqualification. A score higher than you took stands as returned. (If the lower score came from not knowing about a penalty, the rule is different: you add the penalty strokes plus two more.)",
    refs: [ref("3.3b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "sc-handicap-on-card",
    topic: "scoring",
    tier: "competition",
    format: "stroke",
    title: "No handicap on the card",
    situation:
      "In a handicap stroke play competition, you forget to write your handicap on your scorecard. Penalty?",
    choices: [
      { id: "a", text: "Disqualification" },
      { id: "b", text: "Two strokes" },
      { id: "c", text: "No penalty: the Committee is responsible for applying handicaps" },
      { id: "d", text: "You play off scratch" },
    ],
    answerId: "c",
    explanation:
      "Since 2023 you’re no longer responsible for showing your handicap on the card. The Committee works out handicap strokes. You are still responsible for the correct gross score on each hole.",
    refs: [ref("3.3b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "sc-concede",
    topic: "scoring",
    tier: "club",
    format: "match",
    title: "That’s good",
    situation:
      "In match play your opponent says “that’s good” about your two-foot putt, but you tap it in anyway and miss. What’s your score?",
    choices: [
      { id: "a", text: "The putt counts as holed" },
      { id: "b", text: "The miss counts; you must hole out" },
      { id: "c", text: "Loss of hole for playing after a concession" },
      { id: "d", text: "Your opponent can withdraw the concession" },
    ],
    answerId: "a",
    explanation:
      "A concession is final: it can’t be declined or withdrawn. Once your putt is conceded, you’ve holed out with your next stroke and what happens after doesn’t matter.",
    refs: [ref("3.2b")],
    review: "draft",
  },
  {
    kind: "rule",
    id: "sc-net-double-bogey",
    topic: "scoring",
    tier: "casual",
    title: "Blow-up hole",
    situation:
      "You take 10 on a par 4 where you receive one handicap stroke. For handicap purposes, what’s the most you post for that hole?",
    choices: [
      { id: "a", text: "10, every stroke counts" },
      { id: "b", text: "7 (par + 2 + your one stroke)" },
      { id: "c", text: "6 (double bogey)" },
      { id: "d", text: "8 (triple bogey)" },
    ],
    answerId: "b",
    explanation:
      "Under the World Handicap System the maximum hole score for handicap purposes is net double bogey: par, plus two, plus any handicap strokes you get on that hole. This is the Rules of Handicapping, not the Rules of Golf — in a stroke play competition your 10 still counts.",
    refs: [
      {
        rule: "Rules of Handicapping 3.1",
        url: "https://www.usga.org/content/usga/home-page/handicapping/world-handicap-system/2024-revision.html",
      },
    ],
    review: "draft",
  },
  {
    kind: "rule",
    id: "sc-pace",
    topic: "scoring",
    tier: "casual",
    title: "Taking your time",
    situation: "The Rules recommend you play each stroke within how long, once it’s your turn and you’re able to play?",
    choices: [
      { id: "a", text: "20 seconds" },
      { id: "b", text: "40 seconds" },
      { id: "c", text: "60 seconds" },
      { id: "d", text: "There’s no guidance" },
    ],
    answerId: "b",
    explanation:
      "The recommendation is no more than 40 seconds, and usually quicker. Playing out of turn for convenience (“ready golf”) is encouraged in stroke play.",
    refs: [ref("5.6b")],
    review: "draft",
  },
];
