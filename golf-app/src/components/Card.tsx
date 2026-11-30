import type { ReactNode } from "react";
import { Pressable, View, type ViewStyle } from "react-native";
import { ROW } from "../theme/tokens.ts";
import { useTheme } from "../theme/useTheme.ts";
import { Print } from "./Text.tsx";

/** A boxed section of the card with a printed header strip. */
export function CardSection({ title, right, children, style }: { title?: string; right?: ReactNode; children: ReactNode; style?: ViewStyle }) {
  const { c, space } = useTheme();
  return (
    <View style={[{ borderWidth: 1, borderColor: c.gridStrong, backgroundColor: c.paper }, style]}>
      {title ? (
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: space.md,
            height: 32,
            backgroundColor: c.paperShade,
            borderBottomWidth: 1,
            borderBottomColor: c.gridStrong,
          }}
        >
          <Print>{title}</Print>
          {right}
        </View>
      ) : null}
      {children}
    </View>
  );
}

/** One ruled row. Pressable if onPress is given. */
export function Row({
  label,
  value,
  onPress,
  last,
  accessibilityLabel,
}: {
  label: ReactNode;
  value?: ReactNode;
  onPress?: () => void;
  last?: boolean;
  accessibilityLabel?: string;
}) {
  const { c, space } = useTheme();
  const content = (pressed: boolean) => (
    <View
      style={{
        minHeight: ROW,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: space.md,
        paddingHorizontal: space.md,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: c.grid,
        backgroundColor: pressed ? c.paperShade : "transparent",
      }}
    >
      <View style={{ flex: 1 }}>{label}</View>
      {value !== undefined ? <View>{value}</View> : null}
    </View>
  );
  if (!onPress) return content(false);
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel}>
      {({ pressed }) => content(pressed)}
    </Pressable>
  );
}
