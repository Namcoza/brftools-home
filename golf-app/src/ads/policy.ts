// Where and when ads may appear. Pure so it can be tested, and so the rules
// are written down in one place.
//
// Principles:
//   1. Never during a hole or between holes. A round is uninterrupted.
//   2. No interstitials, no app-open ads, no banners pinned over content.
//   3. Native ads only, styled as a clearly labelled "sponsor" line on the
//      card — at the end of a round and at the foot of a rules page.
//   4. Rewarded ads only when the player asks for one (the mulligan).
//   5. New players see nothing until they've finished a few rounds.
//   6. Buying "remove ads" removes everything, including the mulligan ad
//      (the mulligan becomes free, once per round).

export type Placement = "round-summary" | "rules-page-footer" | "mulligan-offer";

export interface AdContext {
  placement: Placement;
  roundsCompleted: number;
  inRound: boolean;
  mulliganUsedThisRound: boolean;
  adsRemoved: boolean;
  /** Ads SDK initialised and consent gathered (or not required). */
  adsReady: boolean;
}

export const AD_POLICY = {
  /** Rounds a new player completes before seeing any native ad. */
  graceRounds: 2,
  /** One mulligan per round, whether from an ad or bought. */
  mulligansPerRound: 1,
} as const;

export type AdDecision =
  | { show: false; reason: string }
  | { show: true; format: "native" | "rewarded" };

export function decideAd(ctx: AdContext): AdDecision {
  if (ctx.placement === "mulligan-offer") {
    if (ctx.mulliganUsedThisRound) return { show: false, reason: "mulligan already used" };
    if (ctx.adsRemoved) return { show: false, reason: "ads removed: mulligan is free" };
    if (!ctx.adsReady) return { show: false, reason: "ads not ready" };
    return { show: true, format: "rewarded" };
  }
  if (ctx.inRound) return { show: false, reason: "never during a round" };
  if (ctx.adsRemoved) return { show: false, reason: "ads removed" };
  if (!ctx.adsReady) return { show: false, reason: "ads not ready" };
  if (ctx.roundsCompleted < AD_POLICY.graceRounds) return { show: false, reason: "new player grace period" };
  return { show: true, format: "native" };
}

/** Whether to offer a mulligan at all (free if ads are removed). */
export function canOfferMulligan(ctx: Omit<AdContext, "placement">): boolean {
  if (ctx.mulliganUsedThisRound) return false;
  if (ctx.adsRemoved) return true;
  return ctx.adsReady;
}

// Note for maintainers: AdsProvider, SponsorLine and useMulligan have .web
// variants. Import them WITHOUT a file extension so Metro can pick the
// platform file; an explicit ".tsx" bypasses platform resolution.
