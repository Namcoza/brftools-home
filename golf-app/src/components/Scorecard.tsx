// The round's card: HOLE / PAR / SCORE rows, nine holes to a block, with the
// player's scores marked in pencil.

import { View } from "react-native";
import { HOLE_PAR } from "../engine/scoring.ts";
import { useTheme } from "../theme/useTheme.ts";
import { ScoreMark } from "./Marks.tsx";
import { Pencil, Print } from "./Text.tsx";

interface Props {
  holes: number;
  scores: (number | null)[];
  current?: number; // 0-based index of the hole being played
  compact?: boolean;
}

export function Scorecard({ holes, scores, current, compact }: Props) {
  const blocks = Math.ceil(holes / 9);
  return (
    <View style={{ gap: 8 }}>
      {Array.from({ length: blocks }, (_, b) => {
        const start = b * 9;
        const count = Math.min(9, holes - start);
        return (
          <Block
            key={b}
            start={start}
            count={count}
            scores={scores.slice(start, start + count)}
            current={current !== undefined ? current - start : undefined}
            totalLabel={blocks === 1 ? "TOT" : b === 0 ? "OUT" : "IN"}
            compact={compact}
          />
        );
      })}
    </View>
  );
}

function Block({
  start,
  count,
  scores,
  current,
  totalLabel,
  compact,
}: {
  start: number;
  count: number;
  scores: (number | null)[];
  current?: number;
  totalLabel: string;
  compact?: boolean;
}) {
  const { c } = useTheme();
  const played = scores.filter((s): s is number => s !== null);
  const total = played.length ? played.reduce((a, b) => a + b, 0) : null;
  const rowH = compact ? 30 : 36;
  const mark = compact ? 24 : 30;
  const cell = (i: number) => ({
    flex: 1,
    height: rowH,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    borderLeftWidth: 1,
    borderLeftColor: c.grid,
    backgroundColor: i === current ? c.paperShade : "transparent",
  });
  const label = { width: 52, height: rowH, justifyContent: "center" as const, paddingLeft: 8 };
  const totalCell = { width: 44, height: rowH, alignItems: "center" as const, justifyContent: "center" as const, borderLeftWidth: 1, borderLeftColor: c.gridStrong };
  const row = (last = false) => ({ flexDirection: "row" as const, borderBottomWidth: last ? 0 : 1, borderBottomColor: c.grid });

  return (
    <View style={{ borderWidth: 1, borderColor: c.gridStrong }} accessible accessibilityLabel={`Scorecard holes ${start + 1} to ${start + count}`}>
      <View style={[row(), { backgroundColor: c.paperShade }]}>
        <View style={label}>
          <Print size={11}>Hole</Print>
        </View>
        {Array.from({ length: count }, (_, i) => (
          <View key={i} style={[cell(i), { backgroundColor: i === current ? c.grid : "transparent" }]}>
            <Print size={12}>{start + i + 1}</Print>
          </View>
        ))}
        <View style={totalCell}>
          <Print size={11}>{totalLabel}</Print>
        </View>
      </View>
      <View style={row()}>
        <View style={label}>
          <Print size={11} color={c.printSoft}>
            Par
          </Print>
        </View>
        {Array.from({ length: count }, (_, i) => (
          <View key={i} style={cell(i)}>
            <Print size={12} color={c.printSoft}>
              {HOLE_PAR}
            </Print>
          </View>
        ))}
        <View style={totalCell}>
          <Print size={12} color={c.printSoft}>
            {HOLE_PAR * count}
          </Print>
        </View>
      </View>
      <View style={row(true)}>
        <View style={label}>
          <Print size={11}>Score</Print>
        </View>
        {Array.from({ length: count }, (_, i) => {
          const s = scores[i];
          return (
            <View key={i} style={cell(i)}>
              {typeof s === "number" ? <ScoreMark strokes={s} size={mark} /> : null}
            </View>
          );
        })}
        <View style={totalCell}>{total !== null ? <Pencil size={compact ? 16 : 19}>{total}</Pencil> : null}</View>
      </View>
    </View>
  );
}
