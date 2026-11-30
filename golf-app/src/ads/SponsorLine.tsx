// A native ad presented as a "sponsor's line" printed at the foot of the card:
// same paper, same grid, clearly labelled as an advertisement, never inside
// the content and never overlapped by it (AdMob native ad policy).

import { Image, View } from "react-native";
import { NativeAd, NativeAdView, NativeAsset, NativeAssetType, TestIds, useNativeAd } from "react-native-google-mobile-ads";
import { Body, Print } from "../components/Text.tsx";
import { useTheme } from "../theme/useTheme.ts";
import { useAds } from "./AdsProvider";
import { configuredUnits } from "./config.ts";
import { decideAd, type Placement } from "./policy.ts";

export function SponsorLine({ placement, roundsCompleted }: { placement: Placement; roundsCompleted: number }) {
  const ads = useAds();
  const decision = decideAd({
    placement,
    roundsCompleted,
    inRound: false,
    mulliganUsedThisRound: false,
    adsRemoved: ads.adsRemoved,
    adsReady: ads.ready,
  });
  const unit = configuredUnits().native ?? TestIds.NATIVE;
  const { status, nativeAd } = useNativeAd({ adUnitId: decision.show ? unit : null, autoLoad: decision.show });
  if (!decision.show || status !== "loaded" || !nativeAd) return null; // no fill = no gap
  return <SponsorCard ad={nativeAd} />;
}

function SponsorCard({ ad }: { ad: NativeAd }) {
  const { c, space } = useTheme();
  return (
    <NativeAdView nativeAd={ad} style={{ borderWidth: 1, borderColor: c.grid, padding: space.md, gap: space.sm }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <Print size={11} color={c.printSoft}>
          Advertisement
        </Print>
        {ad.advertiser ? (
          <NativeAsset assetType={NativeAssetType.ADVERTISER}>
            <Print size={11} color={c.printSoft}>
              {ad.advertiser}
            </Print>
          </NativeAsset>
        ) : null}
      </View>
      <View style={{ flexDirection: "row", gap: space.md, alignItems: "center" }}>
        {ad.icon ? (
          <NativeAsset assetType={NativeAssetType.ICON}>
            <Image source={{ uri: ad.icon.url }} style={{ width: 40, height: 40 }} />
          </NativeAsset>
        ) : null}
        <View style={{ flex: 1, gap: 2 }}>
          <NativeAsset assetType={NativeAssetType.HEADLINE}>
            <Body size={15} style={{ fontWeight: "600" }}>
              {ad.headline}
            </Body>
          </NativeAsset>
          {ad.body ? (
            <NativeAsset assetType={NativeAssetType.BODY}>
              <Body size={13} color={c.printSoft} numberOfLines={2}>
                {ad.body}
              </Body>
            </NativeAsset>
          ) : null}
        </View>
      </View>
      {ad.callToAction ? (
        <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
          <Print size={13}>{ad.callToAction} →</Print>
        </NativeAsset>
      ) : null}
    </NativeAdView>
  );
}
