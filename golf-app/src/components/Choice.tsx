import { Pressable, View } from "react-native";
import { ROW } from "../theme/tokens.ts";
import { useTheme } from "../theme/useTheme.ts";
import { Cross, Tick } from "./Marks.tsx";
import { Body, Print } from "./Text.tsx";

export type ChoiceState = "idle" | "selected" | "correct" | "wrong" | "missed";

/**
 * An answer, laid out like a scorecard row with a tick box. Before reveal the
 * chosen row gets a pencil tick. After reveal: the right answer is ticked in
 * green ink; a wrong pick is crossed in red.
 */
export function Choice({
  letter,
  text,
  state,
  onPress,
  disabled,
}: {
  letter: string;
  text: string;
  state: ChoiceState;
  onPress: () => void;
  disabled?: boolean;
}) {
  const { c, space } = useTheme();
  const border = state === "correct" || state === "missed" ? c.fairway : state === "wrong" ? c.flag : state === "selected" ? c.print : c.grid;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ selected: state === "selected" || state === "correct" || state === "wrong", disabled }}
      accessibilityLabel={`${letter}. ${text}${state === "correct" || state === "missed" ? ". Correct answer" : state === "wrong" ? ". Wrong" : ""}`}
    >
      {({ pressed }) => (
        <View
          style={{
            minHeight: ROW + 8,
            flexDirection: "row",
            alignItems: "center",
            gap: space.md,
            paddingVertical: space.sm,
            paddingHorizontal: space.md,
            borderWidth: state === "idle" ? 1 : 1.5,
            borderColor: border,
            backgroundColor: pressed ? c.paperShade : c.paper,
          }}
        >
          <View style={{ width: 28, height: 28, borderWidth: 1, borderColor: c.gridStrong, alignItems: "center", justifyContent: "center" }}>
            {state === "selected" || state === "correct" ? (
              <Tick color={state === "correct" ? c.fairway : c.pencil} />
            ) : state === "wrong" ? (
              <Cross />
            ) : state === "missed" ? (
              <Tick color={c.fairway} />
            ) : (
              <Print size={12} color={c.printSoft}>
                {letter}
              </Print>
            )}
          </View>
          <Body size={16} style={{ flex: 1 }}>
            {text}
          </Body>
        </View>
      )}
    </Pressable>
  );
}
