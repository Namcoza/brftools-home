// Picking a percentage without a slider dependency: a ruled 0–100 scale you
// tap (in steps of 5) plus fine adjustment. The guess is written in pencil.

import { Pressable, View } from "react-native";
import { Pencil, Print } from "../../components/Text.tsx";
import { useTheme } from "../../theme/useTheme.ts";

const STEPS = Array.from({ length: 21 }, (_, i) => i * 5);

export function OddsPicker({ value, onChange, disabled, actual }: { value: number | null; onChange: (v: number) => void; disabled?: boolean; actual?: number }) {
  const { c } = useTheme();
  const set = (v: number) => onChange(Math.max(0, Math.min(100, v)));
  return (
    <View style={{ gap: 12 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 20 }}>
        <Adjust label="−1" onPress={() => set((value ?? 50) - 1)} disabled={disabled} />
        <View style={{ minWidth: 110, alignItems: "center" }} accessibilityLiveRegion="polite" accessibilityLabel={value === null ? "No guess yet" : `Your guess ${value} percent`}>
          <Pencil size={44}>{value === null ? "–" : `${value}%`}</Pencil>
        </View>
        <Adjust label="+1" onPress={() => set((value ?? 50) + 1)} disabled={disabled} />
      </View>
      <View style={{ flexDirection: "row", height: 44, borderWidth: 1, borderColor: c.gridStrong }} accessibilityRole="adjustable" accessibilityLabel="Percentage scale">
        {STEPS.slice(0, -1).map((s) => {
          const inCell = (v: number | null | undefined) => v !== null && v !== undefined && v >= s && (v < s + 5 || (s === 95 && v === 100));
          return (
            <Pressable key={s} onPress={() => set(s + (s === 95 ? 5 : 0))} disabled={disabled} style={{ flex: 1, borderLeftWidth: s === 0 ? 0 : 1, borderLeftColor: s % 25 === 0 ? c.gridStrong : c.grid, backgroundColor: inCell(value) ? c.paperShade : "transparent", justifyContent: "flex-end", alignItems: "center" }}>
              {inCell(actual) ? <View style={{ position: "absolute", top: 0, bottom: 0, width: 3, backgroundColor: c.fairway }} /> : null}
              {inCell(value) ? <View style={{ width: 2, height: 30, backgroundColor: c.pencil, marginBottom: 6 }} /> : null}
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        {[0, 25, 50, 75, 100].map((n) => (
          <Print key={n} size={11} color={c.printSoft}>
            {n}
          </Print>
        ))}
      </View>
    </View>
  );
}

function Adjust({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label === "+1" ? "Increase by one" : "Decrease by one"} style={{ width: 48, height: 48, borderWidth: 1, borderColor: c.gridStrong, alignItems: "center", justifyContent: "center", opacity: disabled ? 0.4 : 1 }}>
      <Print size={16}>{label}</Print>
    </Pressable>
  );
}
