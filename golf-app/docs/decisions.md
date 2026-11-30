# Decisions

Each decision states what was chosen, why, and what would make it worth revisiting.

---

## 1. Framework: Expo (React Native) with TypeScript

**Chosen:** Expo SDK 58 (React Native 0.88, React 19), Expo Router, TypeScript strict. Builds and store submission through EAS.

| Option | For | Against | Verdict |
|---|---|---|---|
| **Expo / React Native** | One codebase, truly native UI controls on both platforms; Expo handles builds, signing, OTA updates without owning a Mac for every step; the AdMob library has an Expo config plugin; TypeScript matches the rest of your repos; huge hiring/AI-assistance pool | Heavier than native for complex animation; native ad SDK upgrades occasionally lag Expo releases | **Chosen** |
| Flutter | Pixel-identical UI on both platforms, strong performance, Google's own AdMob plugin | Dart; its own rendering means controls don't feel native unless you work at it; larger baseline app size | Strong second. Pick it only if you want bespoke animation-heavy UI everywhere |
| Kotlin Multiplatform (+ SwiftUI / Compose) | Shared logic, fully native UI per platform — the most polished possible | You build and maintain two UIs; more time per feature | Over-engineered for a content game at this stage |
| Native Swift + later Kotlin | Best iOS polish | Writing the app twice | No |

**Why it supports "as polished as possible":** the app is mostly typography, layout and small interactions, which React Native renders with real native views. Polish comes from the design system and details (haptics, safe areas, dynamic type, dark mode), all of which are in place. Where native polish is needed later (e.g. iOS widgets for Hole of the Day, Live Activities), Expo supports native modules without ejecting.

**Revisit if:** you want heavy custom animation (a 3D hole flyover, etc.), or the AdMob library stops keeping up with Expo SDKs.

**Ported to Android how?** Nothing to port: the same code builds both. Platform differences handled already: Android back button (follows the stack; disabled mid-round), predictive back enabled, adaptive icon, edge-to-edge safe areas, no iOS-only APIs. Android-specific checks still to do on a device: font rendering of Kalam/Barlow, ripple vs opacity feedback, switch colours.

Notes from setting up:
- `npx expo install` couldn't reach Expo's API from this environment, so dependencies were resolved with `EXPO_OFFLINE=1` against the SDK's bundled version list. Run `npx expo install --check` once on your machine.
- A **development build** is needed (not Expo Go), because AdMob is a native module: `npx expo run:ios` or `eas build --profile development`.

## 2. Code structure

```
golf-app/
  app.config.ts          Expo config; AdMob app IDs from env (test IDs by default)
  src/app/               routes (Expo Router): one file per screen
  src/features/          screen-level pieces: HolePlayer, RoundPlayer, HandicapPicker
  src/components/        design system: Paper, Text (Print/Body/Pencil), Card, Button, Marks, Scorecard
  src/content/           scenarios, rules book, stats + sources — plain data
  src/engine/            pure logic: bands, round building, scoring, decisions, Rules index
  src/store/             progress model (pure reducer) + provider (persistence)
  src/ads/               policy (pure), consent/SDK bootstrap, native ad + rewarded hooks, .web stubs
  tests/                 node:test — content integrity, engine, progress, ad policy
```

The **engine, content, store model and ad policy have no React Native imports**, so they're tested with Node's built-in runner (30 tests) and could be reused by a backend or a web version.

## 3. Ads

**Goal:** least intrusive ad setup that still earns something.

**Chosen:**
- **Google AdMob** via `react-native-google-mobile-ads` (v17, Expo plugin). Mature, both platforms, built-in consent tooling, mediation later if wanted.
- **Native ads only**, drawn in the app's own style as a printed "Advertisement" line at the foot of the card: on the round summary and at the bottom of rules pages. AdMob native-ad policy requires them to be clearly labelled and never overlapped by content, which this does.
- **One rewarded placement — the mulligan.** After a bad hole the player may choose to watch an ad to replay it (best result par, once per round). Opt-in, the deal is stated on the button before anything plays, as AdMob rewarded-ad policy requires.
- **Never:** interstitials, app-open ads, banners, anything during or between holes, onboarding or practice.
- **Grace period:** no native ads until the player has completed two rounds.
- **Consent first:** Google's UMP form (GDPR/UK, and the iOS tracking prompt if you configure it in AdMob) runs at launch; no ad is requested until it completes. Settings shows "Ad privacy choices" where the law requires it. App measurement is delayed until consent (`delayAppMeasurementInit`).
- **Content rating capped at PG** — golf audience includes juniors; keeps gambling and similar ads out. Also block the "Gambling" and other sensitive categories in the AdMob console.

**Trade-off, stated plainly:** this will earn noticeably less than banner + interstitial apps. Native ads on two low-traffic screens plus an occasional rewarded view is small money per user. The design bet is retention and reviews over ad density.

**Recommended addition:** a one-off **"Remove ads" in-app purchase** (and making the mulligan free for those users — already handled by the policy). Many golfers would rather pay a few pounds than see ads; it's often worth more than the ads. Implement with RevenueCat or `react-native-iap` when you're ready. Not built yet; `adsRemoved` is the hook.

**Before release:** create the AdMob account and units, set real IDs as EAS environment variables (`ADMOB_IOS_APP_ID`, `ADMOB_ANDROID_APP_ID`, `EXPO_PUBLIC_ADMOB_*_NATIVE`, `EXPO_PUBLIC_ADMOB_*_REWARDED`), configure the UMP message in AdMob, add `app-ads.txt` to your website, complete Apple's privacy label and Google's Data safety form (AdMob collects device identifiers).

Rules are in code at `src/ads/policy.ts` and tested.

## 4. Visual design: the scorecard

**Direction:** a club scorecard. Card-stock background, light ruled grid, headings printed in a club green, the player's marks in pencil.

**The rule that keeps it from becoming a gimmick:** *print is the app's voice; pencil is the player's.* Pencil (Kalam) appears only for things the player wrote: answers, scores, their handicap, their guess. Everything else is printed (Barlow Condensed for labels/headings, Barlow for reading). Explanations stay in a highly readable body face.

Golf-native details instead of decoration:
- Scores marked the way golfers mark cards — circle for birdie, square for bogey, double square for double.
- HOLE / PAR / SCORE grid that fills in as you play; OUT/IN/TOT columns.
- "Pencil it in", "Sign the card", "Retire from round", "Mulligan", "Practice ground", "Clubhouse".
- Dark mode is the card under clubhouse lights, not an inverted page.

**Deliberately avoided** (the tells people associate with AI-made apps): purple/blue gradients, glassmorphism, sparkles and emoji, rounded pill buttons with drop shadows, generic 3D illustrations, AI-generated imagery, upbeat filler copy ("Great job! 🎉"), Inter-on-white. No stock mascots. Copy is short and in a golfer's voice.

**Where AI is used and how to be open about it:** content was drafted with AI assistance and is being reviewed by people. Say so plainly in the App Store description and an "About" line ("Scenarios drafted with AI assistance and checked by qualified referees"). Pair it with a named reviewer per scenario once you have one — that is what builds trust, not hiding it.

**Still to design:** app icon (suggest a pencilled circle round a "2" on a ruled card corner — no golf-ball clip art), splash, App Store screenshots, a small hand-drawn hole sketch (yardage-book style) for decision holes.

## 5. Content quality process

- Every rules scenario starts as `review: "draft"`. **Release builds hide drafts** (`src/content/index.ts`); dev and internal test builds show them (`EXPO_PUBLIC_INCLUDE_DRAFTS=1`). Shipping a wrong ruling is the fastest way to lose this audience.
- Get a **qualified referee** (county/union rules official, or someone who has passed the R&A Level 2/3 rules exams) to review each scenario. Record who and when; change to `"reviewed"`.
- Tests enforce: answer present, 2–4 distinct choices, at least one rule reference that links out, explanation present; odds and decision questions use only reliable data and decisions state their assumptions.
- Plan a full content pass for the **2028 Rules edition** in late 2027.

## 6. Roadmap (suggested)

1. **Now → internal test (TestFlight / Play internal):** you play it on device; fix feel; app icon; referee review of the 37 scenarios; Remove-ads IAP.
2. **Content to launch size:** ~150 reviewed rules scenarios across tiers, all usable odds questions, 10–15 putting/short-game decisions. Add a hole sketch to decision holes.
3. **Data partnership** (Shot Scope or Arccos) → long-game decision holes ("lay up or go?") with real expected-score data.
4. **Retention features that fit the theme:** weekly "medal" (same 9 holes for everyone that week, optional leaderboard), match-play mode against a friend, iOS widget for Hole of the Day.
5. **Sync/accounts** only when leaderboards or multi-device need it.

## 7. Open questions for you

1. **Name.** "Marker" is a working title. Check App Store/Play availability and trademarks before investing in it.
2. **Region focus.** Spelling and terms are UK English ("colour", "metres" not used yet, "buggy" vs "cart"): the copy currently says "cart path". Which market first?
3. **Remove-ads price** and whether to have any other paid tier.
4. **Referee.** Do you know a rules official who'd review content, or should we find one?
5. **Repository.** This lives in `golf-app/` of a *public* repo whose main branch deploys your home page. It should move to its own (private) repo. I didn't create one because you hadn't asked — say the word.
