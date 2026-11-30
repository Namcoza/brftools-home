import type { ReactNode } from "react";
import { ScrollView, View, type ViewStyle } from "react-native";
import { SafeAreaView, type Edge } from "react-native-safe-area-context";
import { useTheme } from "../theme/useTheme.ts";

/** A screen: plain card stock, comfortable margins, scrolls if it needs to. */
export function Paper({
  children,
  scroll = true,
  edges = ["top", "left", "right"],
  contentStyle,
  footer,
}: {
  children: ReactNode;
  scroll?: boolean;
  edges?: Edge[];
  contentStyle?: ViewStyle;
  /** Pinned below the scroll area, e.g. the primary action on a hole. */
  footer?: ReactNode;
}) {
  const { c, space } = useTheme();
  const inner: ViewStyle = { paddingHorizontal: space.lg, paddingVertical: space.lg, gap: space.lg, maxWidth: 640, width: "100%", alignSelf: "center" };
  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor: c.paper }}>
      {scroll ? (
        <ScrollView contentContainerStyle={[inner, contentStyle]} keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      ) : (
        <View style={[{ flex: 1 }, inner, contentStyle]}>{children}</View>
      )}
      {footer ? (
        <View style={{ borderTopWidth: 1, borderTopColor: c.gridStrong, backgroundColor: c.paper, paddingHorizontal: space.lg, paddingTop: space.md, paddingBottom: space.lg }}>
          <View style={{ maxWidth: 640, width: "100%", alignSelf: "center" }}>{footer}</View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
