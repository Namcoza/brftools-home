// Rewarded "mulligan": the player chooses to watch an ad to replay a missed
// hole, once per round. The offer states the deal before anything plays
// (AdMob rewarded-ad policy: opt-in, disclosed, skippable).

import { useEffect, useRef } from "react";
import { TestIds, useRewardedAd } from "react-native-google-mobile-ads";
import { useAds } from "./AdsProvider";
import { configuredUnits } from "./config.ts";
import { canOfferMulligan } from "./policy.ts";

export function useMulligan(mulliganUsedThisRound: boolean, onEarned: () => void) {
  const ads = useAds();
  const offer = canOfferMulligan({ roundsCompleted: 0, inRound: true, mulliganUsedThisRound, adsRemoved: ads.adsRemoved, adsReady: ads.ready });
  const unit = configuredUnits().rewarded ?? TestIds.REWARDED;
  const needAd = offer && !ads.adsRemoved;
  const rewarded = useRewardedAd({ adUnitId: needAd ? unit : null, autoLoad: needAd });
  const granted = useRef(false);

  useEffect(() => {
    if (rewarded.earnedReward && !granted.current) {
      granted.current = true;
      onEarned();
    }
  }, [rewarded.earnedReward, onEarned]);

  return {
    available: ads.adsRemoved ? offer : offer && rewarded.status === "loaded",
    free: ads.adsRemoved,
    take: () => (ads.adsRemoved ? onEarned() : rewarded.show()),
  };
}
