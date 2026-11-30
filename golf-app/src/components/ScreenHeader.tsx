import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { useTheme } from "../theme/useTheme.ts";
import { Print, Title } from "./Text.tsx";

/** Printed header strip used at the top of each screen. */
export function ScreenHeader({
  kicker,
  title,
  left,
  right,
}: {
  kicker?: string;
  title: string;
  left?: { label: string; onPress: () => void; a11y?: string };
  right?: ReactNode;
}) {
  const { c } = useTheme();
  return (
    <View style={{ gap: 4, borderBottomWidth: 2, borderBottomColor: c.print, paddingBottom: 10 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 24 }}>
        {left ? (
          <Pressable onPress={left.onPress} accessibilityRole="button" accessibilityLabel={left.a11y ?? left.label} hitSlop={12}>
            <Print color={c.printSoft}>{left.label}</Print>
          </Pressable>
        ) : kicker ? (
          <Print color={c.printSoft}>{kicker}</Print>
        ) : (
          <View />
        )}
        {right}
      </View>
      <Title>{title}</Title>
    </View>
  );
}
