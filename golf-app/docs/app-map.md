# App map: screens, navigation, progress

Working title **Marker** (in golf, the marker is the person who records your score on the card).

## 1. Structure at a glance

Four tabs at the bottom. Everything else opens on top of them and always ends back at **Clubhouse**.

```mermaid
flowchart TD
    Launch([App launch]) --> HasProfile{Profile saved?}
    HasProfile -- no --> OB1[Onboarding 1/3<br/>What it is]
    OB1 --> OB2[Onboarding 2/3<br/>How it scores]
    OB2 --> OB3[Onboarding 3/3<br/>Your game: handicap or usual score]
    OB3 --> Clubhouse
    HasProfile -- yes --> Clubhouse

    subgraph Tabs
        Clubhouse[Clubhouse<br/>home]
        Practice[Practice ground]
        Rules[Rules book]
        Card[My card]
    end

    Clubhouse -- Tee off / Continue round --> Round
    Clubhouse -- Play today's hole --> Daily
    Clubhouse -- Settings --> Settings

    subgraph RoundFlow [Round: full screen, swipe-to-dismiss off]
        Round[Hole n of 9] -- Next hole --> Round
        Round -- Mulligan, opt-in --> Round
        Round -- Sign the card --> Summary[Round summary]
        Round -- Leave → Keep it for later --> Clubhouse
        Round -- Leave → Retire --> Clubhouse
    end

    Summary -- Back to the clubhouse --> Clubhouse
    Summary -- Play another --> Round

    Daily[Hole of the day] -- Back to the clubhouse --> Clubhouse
    Daily -- Leave --> Clubhouse

    Practice -- topic --> PracticeTopic[Practice session<br/>endless, no score]
    PracticeTopic -- ‹ back --> Practice
    Rules -- topic --> RulesTopic[Rules page]
    RulesTopic -- Practise this topic --> PracticeTopic
    RulesTopic -- ‹ back --> Rules
    Card -- round --> History[Past scorecard]
    Card -- topic --> PracticeTopic
    History -- ‹ back --> Card
    Settings -- ‹ Done --> Clubhouse
```

## 2. Screen inventory

| Screen | Route (`src/app/…`) | Presentation | How you get back |
|---|---|---|---|
| Onboarding (3 steps) | `onboarding.tsx` | Replaces the stack, no back gesture | Finishes into Clubhouse. Shown once, until a profile exists |
| Clubhouse | `(tabs)/index.tsx` | Tab, home | It *is* home |
| Practice ground | `(tabs)/practice.tsx` | Tab | Tab bar |
| Practice session | `practice/[topic].tsx` | Push | `‹ Practice ground`, OS back |
| Rules book | `(tabs)/rules.tsx` | Tab | Tab bar |
| Rules page | `rules/[topic].tsx` | Push | `‹ Rules book`, OS back |
| My card | `(tabs)/card.tsx` | Tab | Tab bar |
| Past scorecard | `history/[id].tsx` | Push | `‹ My card`, OS back |
| Round / Hole of the day | `round/[id].tsx` | Full-screen modal, gestures off | `Leave` → choose keep or retire → Clubhouse; or finish |
| Round summary | `summary/[id].tsx` | Replaces the round | `Back to the clubhouse` or `Play another` |
| Settings | `settings.tsx` | Modal sheet | `‹ Done`, swipe down |

Rules for navigation:

- **Home is always one action away.** Every non-tab screen has a visible way back; no screen is a dead end.
- **A round can't be dismissed by accident.** The swipe gesture and Android back are disabled on the round; `Leave` asks what to do.
- **Finishing a round replaces it** with the summary, so back from the summary can't drop you into a finished hole.
- **Android back** follows the same paths as the on-screen back links (Expo Router stack).

## 3. Starting, stopping, resuming

| Situation | What happens |
|---|---|
| Tap **Tee off** | A 9-hole round is built (see §5) and saved immediately as *in progress*. |
| Answer a hole | The result is saved the moment the answer is revealed, before "Next hole". Closing the app at any point loses nothing. |
| **Leave → Keep it for later** | Round stays *in progress*. Clubhouse shows **Continue round** with the card so far. |
| **Leave → Retire from round** | Round is marked *retired*. It stays on My card (greyed, "retired"), doesn't count towards the Rules index. |
| App killed mid-hole | On relaunch, Clubhouse shows Continue round; the unanswered hole is shown again. |
| Tee off while a round is in progress | Not offered: Clubhouse shows Continue instead. (The model also retires an old round if a new one is started, as a safety net.) |
| Last hole answered | **Sign the card** → summary. Round is *complete* and counts. |
| Hole of the day | One hole, same for everyone at your band on that date. Counts towards a day streak, not the index. Leaving retires it for the day. |
| Practice | Never creates a round. Each answer updates per-question memory only. |

## 4. Scoring

Every hole is a **par 3**. Marks follow scorecard convention: circle = birdie, double circle = eagle, square = bogey, double square = double bogey or worse.

| Hole type | Birdie (2) | Par (3) | Bogey (4) | Double (5) |
|---|---|---|---|---|
| **Rules** (with "How sure?" on) | Right + Sure | Right + Think so/Guessing | Wrong + Think so/Guessing | Wrong + Sure |
| **Rules** (confidence off) | — | Right | Wrong | — |
| **Odds** (guess the make %) | within 3 points | within 8 | within 15 | further |
| **Decision** (pick the play) | — | best option, or within 0.03 expected strokes | clearly worse | — |

The confidence step is deliberate: it rewards knowing what you know, which is the same skill as on-course decision making. It can be switched off in Settings.

**Mulligan:** once per round, after a bogey or worse, the player may replay the hole. The best possible replay score is par. It's the only rewarded-ad placement (free if ads are removed).

**Rules index:** a handicap for rules knowledge. Average of the best differentials (strokes − par) from the last 20 completed rounds, using a best-*n* table modelled on the World Handicap System (1 of 3–5 rounds … 8 of 20). Shown from the third round. Negative values are written with a plus, as in golf ("+1.2"). It is labelled as our own measure, not a WHS handicap.

## 5. How a round is built

`src/engine/round.ts`

- Mix per 9 holes: **6 rules, 2 odds, 1 decision** (scales for 18).
- Only content playable at the player's band: odds questions need a published figure for that band; decisions need reliable data for every outcome.
- Priority: holes you **got wrong last time always come back first** (simple spaced repetition), then holes you've never seen, then others. Rules holes are weighted by tier: low handicaps get more competition-level rulings, high handicaps more casual ones.
- Seeded random order, so a round can be rebuilt from its seed and tests are deterministic. Answer order is also shuffled per hole.

## 6. Progress & persistence

`src/store/model.ts` (pure reducer, tested) + `ProgressProvider.tsx` (saves after every change).

```
ProgressState
├─ profile      band (0/5/10/15/20/25), how it was chosen, createdAt
├─ settings     confidenceScoring, haptics, roundLength (9|18)
├─ rounds[]     id, mode (round|daily), seed, band, startedAt, finishedAt,
│               status (in-progress|complete|retired), holeIds[], results[], mulliganUsed
├─ stats{id}    seen, correct, lastSeen, lastCorrect   ← drives "worth another look"
└─ daily        lastDate, streak
```

- **v1 stores everything on the device** (AsyncStorage, one versioned JSON document). No account, no server, nothing to secure or back up. This also keeps the privacy label simple.
- `version` + `migrate()`: unknown versions are discarded rather than misread.
- **Next step for sync** (when there's a reason to: multiple devices, leaderboards): sign in with Apple/Google, push the same document to a small backend or iCloud key-value / Google Drive app data. The reducer doesn't change.
- **Data limits:** rounds grow by ~1 KB each. If this ever matters, keep the last 200 rounds plus aggregates; a move to SQLite (`expo-sqlite`) is a swap of the provider only.

## 7. Where ads can appear

Marked on the map above. Full policy in `src/ads/policy.ts` and [decisions.md](decisions.md#3-ads).

| Placement | Format | When |
|---|---|---|
| Round summary, below the actions | Native, styled as a printed "Advertisement" line | After the player's first 2 completed rounds |
| Foot of a Rules page | Native, same style | Same |
| Mulligan offer | Rewarded, opt-in | Only when the player taps it |
| **Never** | — | During a hole, between holes, on launch, onboarding, practice, or as interstitials |
