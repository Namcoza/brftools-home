# Marker (working title)

A golf app for iOS and Android that tests rules knowledge and on-course decision making through realistic scenarios, scored like a round. Answers about odds are compared with real data for golfers at the player's handicap.

Status: **prototype frame**. All screens, navigation, scoring, progress, and the ads integration are built and tested; content is a first draft awaiting referee review.

| Doc | What's in it |
|---|---|
| [docs/app-map.md](docs/app-map.md) | Every screen, how you move between them, start/stop/resume, scoring, progress model, ad placements |
| [docs/research.md](docs/research.md) | Rules edition timing, copyright, common rules mistakes, competitors, handicap-banded make-percentage data with sources |
| [docs/decisions.md](docs/decisions.md) | Framework, ads, visual design, content review, roadmap, open questions |

| Clubhouse | A rules hole | Ruling revealed | Round summary |
|---|---|---|---|
| ![](docs/screens/04-clubhouse.png) | ![](docs/screens/07-confidence.png) | ![](docs/screens/08r-rule-reveal.png) | ![](docs/screens/10-summary.png) |

| Odds hole | Mid-round card | My card | Dark mode |
|---|---|---|---|
| ![](docs/screens/08-reveal.png) | ![](docs/screens/09-midround.png) | ![](docs/screens/12-card.png) | ![](docs/screens/16-dark-hole.png) |

Screenshots are from the web preview build (`npm run export:web`), which uses the same components as the apps.

## Stack

Expo SDK 58 · React Native 0.88 · Expo Router · TypeScript (strict) · AsyncStorage · Google Mobile Ads (AdMob) with UMP consent · Node's built-in test runner.

## Commands

Run from this folder (`golf-app/`). Node 22+.

| Task | Command |
|---|---|
| Install | `npm ci` |
| Type check | `npm run check` |
| Test | `npm test` |
| Run on iOS simulator (needs Xcode) | `npm run ios` |
| Run on Android emulator/device | `npm run android` |
| Web preview of the UI (no ads) | `npm run web` |
| Cloud builds / store submission | `npx eas-cli@latest build` · `submit` |

AdMob is a native module, so the app runs in a **development build**, not Expo Go. `npm run ios` / `npm run android` creates one locally; `eas build --profile development` does it in the cloud.

To see draft (unreviewed) rules content in a release-style build, set `EXPO_PUBLIC_INCLUDE_DRAFTS=1`. Development builds always show drafts.

## Configuration

All optional in development; needed for release. Set them as EAS environment variables — never commit real values (this repository is public).

| Variable | Purpose | Default |
|---|---|---|
| `IOS_BUNDLE_ID` | App Store bundle identifier | `com.example.marker` |
| `ANDROID_PACKAGE` | Play Store package name | `com.example.marker` |
| `ADMOB_IOS_APP_ID` / `ADMOB_ANDROID_APP_ID` | AdMob app IDs | Google's sample app IDs (test ads only) |
| `EXPO_PUBLIC_ADMOB_IOS_NATIVE` / `EXPO_PUBLIC_ADMOB_ANDROID_NATIVE` | Native ad unit (sponsor line) | Google test unit |
| `EXPO_PUBLIC_ADMOB_IOS_REWARDED` / `EXPO_PUBLIC_ADMOB_ANDROID_REWARDED` | Rewarded ad unit (mulligan) | Google test unit |
| `EXPO_PUBLIC_INCLUDE_DRAFTS` | `1` shows unreviewed content | off in release |

## Data

Progress is stored only on the device (one versioned JSON document in AsyncStorage). No accounts, no server, nothing collected by the app itself. The AdMob SDK collects device identifiers for ads, subject to the consent the player gives.

## Layout

```
app.config.ts      Expo config (name, IDs, plugins)
src/app/           screens (Expo Router routes)
src/features/      HolePlayer, RoundPlayer, HandicapPicker
src/components/    design system: Paper, Print/Body/Pencil text, Card, Button, Marks, Scorecard
src/content/       scenarios, rules book, stats and sources
src/engine/        bands, round building, scoring, decisions, Rules index (pure)
src/store/         progress model (pure) and persistence provider
src/ads/           ad policy (pure), consent + SDK bootstrap, native/rewarded, web stubs
tests/             node:test suites
docs/              map, research, decisions, screenshots
```
