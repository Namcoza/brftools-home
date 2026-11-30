// The player's marks, drawn as pencil strokes: the tick in an answer box and
// the circles and squares golfers draw round scores on a card.

import { View } from "react-native";
import Svg, { Path, Rect, Circle } from "react-native-svg";
import { scoreName } from "../engine/scoring.ts";
import { useTheme } from "../theme/useTheme.ts";
import { Pencil } from "./Text.tsx";

/** A hand-drawn tick. Slightly uneven on purpose, as a pencil would be. */
export function Tick({ size = 22, color }: { size?: number; color?: string }) {
  const { c } = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M3.5 13.2 C5.6 14.6 7.4 16.6 9.1 19.4 C12.1 12.6 15.8 7.9 21 3.8" stroke={color ?? c.pencil} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </Svg>
  );
}

/** A hand-drawn cross, for a wrong answer the player chose. */
export function Cross({ size = 22, color }: { size?: number; color?: string }) {
  const { c } = useTheme();
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path d="M5 5.5 C9.5 10 14 14.4 19.2 18.6 M18.6 5 C13.8 9.6 9.6 14 5.4 19" stroke={color ?? c.flag} strokeWidth={2.2} strokeLinecap="round" fill="none" />
    </Svg>
  );
}

/**
 * A score as written on a card: eagle = double circle, birdie = circle,
 * par = plain, bogey = square, double bogey or worse = double square.
 */
export function ScoreMark({ strokes, size = 34 }: { strokes: number; size?: number }) {
  const { c } = useTheme();
  const name = scoreName(strokes);
  const stroke = c.pencil;
  const s = size;
  return (
    <View style={{ width: s, height: s, alignItems: "center", justifyContent: "center" }} accessibilityLabel={`${strokes}, ${name}`}>
      <Svg width={s} height={s} style={{ position: "absolute" }}>
        {(name === "birdie" || name === "eagle") && <Circle cx={s / 2} cy={s / 2} r={s / 2 - 2} stroke={stroke} strokeWidth={1.4} fill="none" />}
        {name === "eagle" && <Circle cx={s / 2} cy={s / 2} r={s / 2 - 5.5} stroke={stroke} strokeWidth={1.2} fill="none" />}
        {(name === "bogey" || name === "double" || name === "worse") && <Rect x={2} y={2} width={s - 4} height={s - 4} stroke={stroke} strokeWidth={1.4} fill="none" />}
        {(name === "double" || name === "worse") && <Rect x={5.5} y={5.5} width={s - 11} height={s - 11} stroke={stroke} strokeWidth={1.2} fill="none" />}
      </Svg>
      <Pencil size={s * 0.52} style={{ lineHeight: s * 0.7 }}>
        {strokes}
      </Pencil>
    </View>
  );
}
