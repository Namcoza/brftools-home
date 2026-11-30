// The four tabs. Clubhouse is home; every flow ends back here.

import { Redirect, Tabs } from "expo-router";
import { fonts } from "../../theme/tokens.ts";
import { useTheme } from "../../theme/useTheme.ts";
import { useProgress } from "../../store/ProgressProvider.tsx";

export default function TabsLayout() {
  const { c } = useTheme();
  const { state } = useProgress();
  if (!state.profile) return <Redirect href="/onboarding" />;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: c.print,
        tabBarInactiveTintColor: c.printSoft,
        tabBarStyle: { backgroundColor: c.paper, borderTopColor: c.gridStrong, borderTopWidth: 1 },
        tabBarLabelStyle: { fontFamily: fonts.print, fontSize: 13, letterSpacing: 1, textTransform: "uppercase" },
        tabBarIconStyle: { display: "none" },
        tabBarItemStyle: { justifyContent: "center" },
      }}
    >
      <Tabs.Screen name="index" options={{ title: "Clubhouse" }} />
      <Tabs.Screen name="practice" options={{ title: "Practice" }} />
      <Tabs.Screen name="rules" options={{ title: "Rules" }} />
      <Tabs.Screen name="card" options={{ title: "My card" }} />
    </Tabs>
  );
}
