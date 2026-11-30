// Ad unit IDs. Real IDs are injected at build time through EXPO_PUBLIC_*
// environment variables (set in EAS, never committed). Without them the app
// uses Google's test units, which can't earn money and can't get the AdMob
// account flagged during development.

import { Platform } from "react-native";

const env = (name: string): string | undefined => process.env[name] || undefined;

export interface AdUnits {
  native: string | null;
  rewarded: string | null;
}

/** Returns null units when real IDs aren't configured; the caller substitutes test IDs. */
export function configuredUnits(): AdUnits {
  if (Platform.OS === "ios") {
    return { native: env("EXPO_PUBLIC_ADMOB_IOS_NATIVE"), rewarded: env("EXPO_PUBLIC_ADMOB_IOS_REWARDED") } as AdUnits;
  }
  if (Platform.OS === "android") {
    return { native: env("EXPO_PUBLIC_ADMOB_ANDROID_NATIVE"), rewarded: env("EXPO_PUBLIC_ADMOB_ANDROID_REWARDED") } as AdUnits;
  }
  return { native: null, rewarded: null };
}
