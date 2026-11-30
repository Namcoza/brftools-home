import { Pressable, View } from "react-native";
import { ROW } from "../theme/tokens.ts";
import { useTheme } from "../theme/useTheme.ts";
import { Print } from "./Text.tsx";

/**
 * Printed button. Primary is solid club colour; secondary is an outlined box.
 * Square corners: it's printed on a card, not a pill on a web page.
 */
export function Button({
  label,
  onPress,
  kind = "primary",
  disabled,
  hint,
}: {
  label: string;
  onPress: () => void;
  kind?: "primary" | "secondary" | "quiet";
  disabled?: boolean;
  hint?: string;
}) {
  const { c } = useTheme();
  const solid = kind === "primary";
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityHint={hint}
      style={({ pressed }) => ({ opacity: disabled ? 0.4 : pressed ? 0.75 : 1 })}
    >
      <View
        style={{
          minHeight: ROW,
          paddingHorizontal: 16,
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 2,
          borderWidth: kind === "quiet" ? 0 : 1.5,
          borderColor: c.print,
          backgroundColor: solid ? c.print : "transparent",
        }}
      >
        <Print size={16} color={solid ? c.paper : c.print}>
          {label}
        </Print>
      </View>
    </Pressable>
  );
}
