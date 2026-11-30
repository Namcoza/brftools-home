// Native (iOS/Android) ads bootstrap: gather consent (GDPR/UK via Google's UMP,
// and the iOS tracking prompt if configured in AdMob), then start the SDK.
// Ads are never requested before this finishes. See AdsProvider.web.tsx for web.

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import mobileAds, { AdsConsent, AdsConsentPrivacyOptionsRequirementStatus, MaxAdContentRating } from "react-native-google-mobile-ads";

interface AdsState {
  ready: boolean;
  /** Show a "Privacy choices" row in Settings when the user is in a region that requires it. */
  privacyOptionsRequired: boolean;
  openPrivacyOptions: () => Promise<void>;
  /** Until in-app purchase is wired up this is always false. */
  adsRemoved: boolean;
}

const AdsContext = createContext<AdsState>({
  ready: false,
  privacyOptionsRequired: false,
  openPrivacyOptions: async () => {},
  adsRemoved: false,
});

export function AdsProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [privacyOptionsRequired, setPrivacyOptionsRequired] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const info = await AdsConsent.gatherConsent();
        if (cancelled) return;
        setPrivacyOptionsRequired(info.privacyOptionsRequirementStatus === AdsConsentPrivacyOptionsRequirementStatus.REQUIRED);
        if (!info.canRequestAds) return;
        await mobileAds().setRequestConfiguration({
          // Golf content suits everyone; keep ads to general audiences.
          maxAdContentRating: MaxAdContentRating.PG,
        });
        await mobileAds().initialize();
        if (!cancelled) setReady(true);
      } catch {
        // No consent form, offline, or SDK error: carry on without ads.
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const openPrivacyOptions = useCallback(async () => {
    await AdsConsent.showPrivacyOptionsForm();
  }, []);

  return <AdsContext.Provider value={{ ready, privacyOptionsRequired, openPrivacyOptions, adsRemoved: false }}>{children}</AdsContext.Provider>;
}

export const useAds = () => useContext(AdsContext);
