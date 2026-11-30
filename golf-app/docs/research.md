# Research notes

Compiled 30 Nov 2026. The session's network blocked direct page fetches, so everything below comes from web-search results (which quote and summarise the pages). Every figure carries its source; where I couldn't confirm something it says so. **Verify the starred (★) items before launch.**

---

## 1. Which Rules edition to build against

- The **2023 Rules of Golf** are in force. Secondary sources (Lazar Golf; PGA Magazine, May 2026; an R&A article on the 2026 Model Local Rules) say the **next full edition is due 1 January 2028**. ★ I could not open the R&A/USGA pages to confirm this first-hand.
- The R&A and USGA publish **quarterly "Additional Clarifications"** (latest found: 1 July 2026) and new/updated **Model Local Rules** (January 2026 set: A-4 internal out of bounds from the tee only, E-13, E-14, F-2, F-5, G-6 motorised transport, G-9 damaged-club repair, M-4).
- Separate from the Rules: ball-testing changes from 2028 for elite play, **2030 for club golfers**; proposed distance Local Rules for elite play only. Not relevant to club golfers yet.

**Implication:** build on 2023 now, and plan a content revision for late 2027. Every scenario carries rule references (`refs`) so affected items can be found in one pass. Scenarios that depend on a Model Local Rule (e.g. E-5 out-of-bounds alternative) say so in the question.

## 2. Copyright and naming

- The Rules text is © R&A Rules Limited / USGA; the books state no reproduction without written permission. USGA site/app terms give a personal, non-commercial licence only. I found no public licensing scheme for third-party apps. ★
- The USGA lists a small number of officially licensed products that may say "USGA Licensee".

**What the app does:** writes every scenario and explanation in its own words, cites rule numbers, and **links out** to randa.org for the official text. It states it isn't affiliated with or endorsed by either body. Don't use their logos or names in the app name or icon.

**Recommended:** email the R&A (and USGA) before launch describing the approach and ask whether a licence is needed for quoting short extracts. If they offer one, quoting the actual rule text under each answer would be a quality upgrade.

## 3. What club golfers get wrong (content priorities)

No survey ranks amateur breaches by frequency. ★ The best available signals:

- Rules experts (Golf Monthly, GolfMagic, National Club Golfer) repeatedly name: **yellow penalty areas** (taking red/lateral relief), **nearest vs nicest point of relief** (cart paths), **not announcing a provisional**, **lifting to identify without marking**, **improving the lie** while identifying.
- A Golf Digest field test (one four-ball, anecdotal) saw 15 of the then 34 Rules broken; most common were **advice**, **marking and replacing on the green**, **practice during a hole**, **not holing out**.

The first 37 rules scenarios (`src/content/scenarios/rules.ts`) cover these first, then the 2019/2023 changes golfers often haven't caught up with (double hits, flagstick, damaged clubs, handicap on the card, back-on-the-line drops).

**Content tiers** (to suit casual through competitive):

| Tier | Who | Examples |
|---|---|---|
| casual | Social golfers, beginners | Flagstick, search time, drop height, ball falls off tee |
| club | Regular club golfers, first medals | Provisional wording, wrong green, damaged club, advice |
| competition | Competitive amateurs | 15 clubs, signing for a wrong score, slope on rangefinders, back-on-the-line relief area |

## 4. Competitors

From App Store listings (not tested):

| App | What it is | Note |
|---|---|---|
| GolfRuleCaddie (successor to GolfQuis) | Rules quiz, "2,100+ questions written by Rules Officials", AI assistant | The main quiz competitor. Volume of questions is its strength. |
| GolfRules AI | AI rules lookup, paid Pro tier | Lookup tool, not a game |
| Golf Quizzeria | General golf trivia | Light |
| The Official Rules of Golf (USGA) / R&A Rules of Golf | Free official reference, USGA added "Question of the Day" | Free and authoritative; don't compete on reference |

**Where this app is different:** (1) decision making and **handicap-specific make percentages**, which no rules app covers; (2) scoring as a round with a Rules index, rather than a quiz percentage; (3) referee-reviewed scenarios over raw question count. Competing on volume with GolfRuleCaddie is a losing game; quality, design and the odds/decisions angle are the edge.

## 5. Handicap-aligned performance data

All figures below are **Shot Scope** amateur shot-tracking data as reported by the publisher named. They are in `src/content/data/stats.ts` exactly as published; nothing is interpolated. Rows marked *conflicting* are kept for reference but **the app refuses to build questions from them** (enforced by tests).

### 5.1 Putts holed (%) by distance and handicap

| Distance | Scr | 5 | 10 | 15 | 20 | 25 | Source | Status |
|---|---|---|---|---|---|---|---|---|
| 0–3 ft | 98 | 96 | 96 | 93 | 90 | 88 | MyGolfSpy full chart; matches First Call Golf release | high |
| 3–6 ft | 76 | 67 | 65 | 59 | 55 | 48 | MyGolfSpy | high |
| 6–9 ft | 49 | 44 | 39 | 36 | 33 | 30 | MyGolfSpy | high |
| 9–12 ft | 34 | 34 | 26 | 22 | 18 | 17 | MyGolfSpy | high |
| 12–18 ft | 25.1 | 23.9 | 20.2 | 20.2 | 18.8 | 16.0 | Shot Scope blog | conflicting: MyGolfSpy gives 19 / 12 for Scr / 25 |
| 18–24 ft | 12 | 13 | 10 | 9 | 7 | 6 | First Call Golf (Shot Scope release, Nov 2025) | high (Scr/25 match MyGolfSpy) |
| 24–30 ft | 8.3 | 10.1 | 5.4 | 7.8 | 6.8 | 6.3 | Shot Scope blog | conflicting: MyGolfSpy 7 / 4; not monotonic |
| 30 ft+ | 4.3 | 4.3 | 2.8 | 3.2 | 1.9 | 2.3 | Shot Scope blog | conflicting: MyGolfSpy 4 / 2 |

What the data says (useful for explanations): the biggest gap between handicaps is **3–6 ft**; from **18 ft and beyond** handicaps differ by only a few points in holing out — they differ in what they leave.

### 5.2 Other benchmarks found

| Stat | Scr | 5 | 10 | 15 | 20 | 25 | Source | Status |
|---|---|---|---|---|---|---|---|---|
| Up and down from inside 50 yds (%) | 54 | 47 | 39 | 34 | 31 | — | Golf Monthly, sponsored by Shot Scope | medium (no 25 figure) |
| Greens in regulation (%) | 59 | 41 | 32 | 21 | 14* | — | Golf Monthly 2026 (*20 from a different article) | conflicting: an earlier GM table gives 52/37/32/23/19/15 |
| Three-putts per round | 0.8 | — | 2.4 | — | 4.5 | 5.8 | Golf Monthly / Shot Scope series | not loaded: per-round vs per-hole definitions differ between articles |
| Up and down by band, Scr vs 18 hcp | 0–25 yds: 57 vs 26; 25–50 yds: 35 vs 12 | | | | | | Golf Monthly | not loaded: different band split |

### 5.3 What I could not find (and did not make up)

- **GIR by approach distance by handicap.** One site (Golfity) publishes a table (e.g. 150–175 yds: scratch 55%, 5–10 hcp 36%, 15–20 hcp 20%) but names no dataset. Not used.
- **Expected strokes from a distance and lie by handicap** (an amateur strokes-gained baseline). Broadie's *Every Shot Counts* has 90- and 80-golfer tables; I couldn't get the values. Blog figures disagree with each other. Not used.
- **Lay-up vs go-for-it data** by handicap (e.g. over water). Lou Stagner (Arccos) argues amateurs lay up too often, without published numbers.

This is why the decision holes in v1 only use **putting outcomes**, where the data is solid, and state their assumptions on screen. Long-game decisions ("go for the green over water from 180?") need the missing baseline.

### 5.4 Data licensing (recommended before launch)

The figures are public, but a commercial app built around them should have permission and a richer dataset. In order of usefulness:

1. **Shot Scope** — owns all the data above, publishes it widely for marketing, and has handicap-banded stats for putting, short game and approach. Ask for a data partnership (attribution in-app in exchange for the tables). Best single option.
2. **Arccos** (Lou Stagner's data) — much larger dataset including approach proximity and strokes-gained by handicap; would unlock long-game decision holes.
3. **Mark Broadie / Golfmetrics** — the amateur strokes-gained baselines; licence or permission to use the book's tables.

## 6. Handicapping facts used

- **Net double bogey** is the WHS maximum hole score for handicap purposes: par + 2 + handicap strokes received on the hole.
- **2024 WHS revision**: Course Handicap = Handicap Index × (Slope / 113) + (Course Rating − Par). Effective 16/17 Jan 2024 in the US/Canada, April 2024 in GB&I.
- Not needed in v1, but useful for a future "handicap rules" topic.

## 7. Frameworks and ads

Moved to [decisions.md](decisions.md), with the reasoning.

## Sources

Rules and handicapping
- R&A, Rule 17 (penalty areas): https://www.randa.org/rog/the-rules-of-golf/rule-17
- R&A, New and updated Model Local Rules for 2026: https://www.randa.org/articles/new-and-updated-model-local-rules-for-2026
- R&A, Additional Clarifications, 1 July 2026: https://www.randa.org/articles/additional-clarifications-1-july-2026-update
- Lazar Golf, "Rules of Golf 2027: no new edition until 1 January 2028": https://lazar.golf/en/rules/golf-rules-2027
- PGA Magazine, May 2026, Rules Talk: https://read.nxtbook.com/ggrw/pga_magazine_digital/may_2026/rules_talk.html
- R&A, golf ball testing from 2028: https://www.randa.org/articles/decision-to-revise-golf-ball-testing-conditions-beginning-in-2028-announced
- USGA, key Rules changes for 2023: https://usga.org/content/usga/home-page/articles/2022/11/key-rules-of-golf-changes-2023.html
- USGA, WHS 2024 revision: https://www.usga.org/content/usga/home-page/handicapping/world-handicap-system/2024-revision.html
- Golf Monthly, 2024 WHS changes: https://www.golfmonthly.com/golf-rules/6-biggest-changes-from-the-2024-world-handicap-system-revisions
- USGA terms and conditions: https://www.usga.org/terms-and-conditions.html

Common mistakes
- GolfMagic, most common broken rules: https://www.golfmagic.com/news/6-most-common-broken-rules-golf
- Golf Monthly, rules golfers still get wrong: https://www.golfmonthly.com/videos/rules/10-rules-golfers-still-get-wrong
- Golf Digest, rules field test: https://www.golfdigest.com/magazine/2010-09/rules-field-test

Performance data
- MyGolfSpy, Putting make percentage by handicap (full chart): https://mygolfspy.com/news-opinion/putting-make-percentage-by-handicap-full-chart-are-you-above-or-below-average/
- Shot Scope blog, putting make percentages by handicap: https://shotscope.com/blog/practice-green/stats-and-data/putting-make-percentages-by-handicap-how-do-you-compare/
- First Call Golf, Shot Scope putting release (Nov 2025): https://www.firstcallgolf.com/industry-news/release/2025-11-21/the-thrill-of-draining-bombs-and-the-agony-of-short-misses
- Golf Monthly, up and down from inside 50 yards: https://www.golfmonthly.com/features/scratch-vs-10-vs-20-how-often-do-amateur-golfers-get-up-and-down-from-inside-50-yards
- Golf Monthly, GIR for 5/10/15 handicaps: https://www.golfmonthly.com/features/how-many-greens-in-regulation-5-10-and-15-handicap-golfers
- Golf Monthly, scratch vs 18 handicap: https://www.golfmonthly.com/features/scratch-vs-18-handicap-how-the-stats-compare
- Golf Monthly, 3-putts per round: https://golfmonthly.com/features/data-reveals-how-many-3-putts-amateur-golfers-make-per-round
- Golfity, GIR by distance (unsourced, not used): https://golfity.com/blog/greens-in-regulation-by-distance-where-you-actually-hit-them
- GOLF.com, GIR by handicap (Lou Stagner): https://golf.com/instruction/greens-in-regulation-by-handicap-play-smart/
- Arccos, is laying up helping or hurting: https://uk.arccosgolf.com/blogs/community/is-laying-up-helping-or-hurting-your-scores

Competitors
- GolfQuis / GolfRuleCaddie: https://apps.apple.com/app/golfquis/id1033917920
- GolfRules AI: https://apps.apple.com/app/id6759045780
- The Official Rules of Golf (USGA): https://apps.apple.com/us/app/-/id347349889
