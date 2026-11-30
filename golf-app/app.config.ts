import type { ExpoConfig } from "expo/config";

// Working title. Change it here and in src/brand.ts when the name is settled.
const NAME = "Marker";

// AdMob app IDs come from the environment so real IDs never live in this public
// repository. The fallbacks are Google's published sample app IDs, which only
// ever serve test ads. Set ADMOB_IOS_APP_ID / ADMOB_ANDROID_APP_ID as EAS
// environment variables for release builds.
const GOOGLE_SAMPLE_IOS_APP_ID = "ca-app-pub-3940256099942544~1458002511";
const GOOGLE_SAMPLE_ANDROID_APP_ID = "ca-app-pub-3940256099942544~3347511713";

const config: ExpoConfig = {
  name: NAME,
  slug: "marker-golf",
  scheme: "marker",
  version: "0.1.0",
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "automatic",
  ios: {
    supportsTablet: true,
    bundleIdentifier: process.env.IOS_BUNDLE_ID ?? "com.example.marker",
    config: { usesNonExemptEncryption: false },
  },
  android: {
    package: process.env.ANDROID_PACKAGE ?? "com.example.marker",
    adaptiveIcon: {
      backgroundColor: "#F7F5EE",
      foregroundImage: "./assets/android-icon-foreground.png",
      backgroundImage: "./assets/android-icon-background.png",
      monochromeImage: "./assets/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: true,
  },
  web: {
    favicon: "./assets/favicon.png",
    output: "single",
  },
  plugins: [
    "expo-router",
    "expo-font",
    [
      "react-native-google-mobile-ads",
      {
        iosAppId: process.env.ADMOB_IOS_APP_ID ?? GOOGLE_SAMPLE_IOS_APP_ID,
        androidAppId: process.env.ADMOB_ANDROID_APP_ID ?? GOOGLE_SAMPLE_ANDROID_APP_ID,
        // Do not start ad measurement until consent has been gathered.
        delayAppMeasurementInit: true,
        userTrackingUsageDescription:
          "Your choice here only affects which ads you see. Ads never appear while you are playing a hole.",
      },
    ],
  ],
  experiments: {
    typedRoutes: true,
  },
};

export default config;
