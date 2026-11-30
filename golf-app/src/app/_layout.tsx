// Root navigator. Everything above the tabs: onboarding, a round in play, the
// round summary, settings. See docs/app-map.md for the full map.

import { Barlow_400Regular, Barlow_500Medium } from "@expo-google-fonts/barlow";
import { BarlowCondensed_500Medium, BarlowCondensed_600SemiBold } from "@expo-google-fonts/barlow-condensed";
import { Kalam_400Regular, Kalam_700Bold } from "@expo-google-fonts/kalam";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AdsProvider } from "../ads/AdsProvider";
import { ProgressProvider, useProgress } from "../store/ProgressProvider.tsx";
import { useTheme } from "../theme/useTheme.ts";

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Barlow_400Regular,
    Barlow_500Medium,
    BarlowCondensed_500Medium,
    BarlowCondensed_600SemiBold,
    Kalam_400Regular,
    Kalam_700Bold,
  });

  return (
    <SafeAreaProvider>
      <ProgressProvider>
        <AdsProvider>{fontsLoaded ? <Navigator /> : null}</AdsProvider>
      </ProgressProvider>
    </SafeAreaProvider>
  );
}

function Navigator() {
  const { c, scheme } = useTheme();
  const { ready } = useProgress();

  useEffect(() => {
    if (ready) SplashScreen.hideAsync().catch(() => {});
  }, [ready]);

  if (!ready) return null;

  return (
    <>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.paper } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="onboarding" options={{ gestureEnabled: false, animation: "fade" }} />
        {/* A round is full-screen and can't be swiped away: leaving goes through "Leave round?" */}
        <Stack.Screen name="round/[id]" options={{ presentation: "fullScreenModal", gestureEnabled: false }} />
        <Stack.Screen name="summary/[id]" options={{ gestureEnabled: false, animation: "fade" }} />
        <Stack.Screen name="practice/[topic]" />
        <Stack.Screen name="rules/[topic]" />
        <Stack.Screen name="history/[id]" />
        <Stack.Screen name="settings" options={{ presentation: "modal" }} />
      </Stack>
    </>
  );
}
