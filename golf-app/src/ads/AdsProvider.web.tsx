// Web build (used for design previews only): no ads SDK.
import { createContext, useContext, type ReactNode } from "react";

interface AdsState {
  ready: boolean;
  privacyOptionsRequired: boolean;
  openPrivacyOptions: () => Promise<void>;
  adsRemoved: boolean;
}

const value: AdsState = { ready: false, privacyOptionsRequired: false, openPrivacyOptions: async () => {}, adsRemoved: false };
const AdsContext = createContext<AdsState>(value);

export function AdsProvider({ children }: { children: ReactNode }) {
  return <AdsContext.Provider value={value}>{children}</AdsContext.Provider>;
}

export const useAds = () => useContext(AdsContext);
