// "What's your game?" — a handicap index if you have one, or your usual score.

import { useState } from "react";
import { TextInput, View } from "react-native";
import { Button } from "../components/Button.tsx";
import { CardSection, Row } from "../components/Card.tsx";
import { Tick } from "../components/Marks.tsx";
import { Body, Print } from "../components/Text.tsx";
import type { HandicapBand } from "../content/types.ts";
import { bandFromIndex, bandLabel, TYPICAL_SCORES } from "../engine/band.ts";
import { useTheme } from "../theme/useTheme.ts";

export interface Pick {
  band: HandicapBand;
  source: "index" | "typical-score";
}

export function HandicapPicker({ onPick, cta }: { onPick: (p: Pick) => void; cta: string }) {
  const { c, space, fonts } = useTheme();
  const [mode, setMode] = useState<"index" | "typical-score">("index");
  const [text, setText] = useState("");
  const [typical, setTypical] = useState<HandicapBand | null>(null);
  const parsed = Number(text.replace(",", ".").replace("+", "-"));
  const indexValid = text.trim() !== "" && Number.isFinite(parsed) && parsed >= -10 && parsed <= 54;
  const band = mode === "index" ? (indexValid ? bandFromIndex(parsed) : null) : typical;

  return (
    <View style={{ gap: space.lg }}>
      <View style={{ flexDirection: "row", gap: space.sm }}>
        <View style={{ flex: 1 }}>
          <Button kind={mode === "index" ? "primary" : "secondary"} label="I have a handicap" onPress={() => setMode("index")} />
        </View>
        <View style={{ flex: 1 }}>
          <Button kind={mode === "typical-score" ? "primary" : "secondary"} label="I don't" onPress={() => setMode("typical-score")} />
        </View>
      </View>

      {mode === "index" ? (
        <CardSection title="Handicap index">
          <View style={{ padding: space.md, gap: space.sm }}>
            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="e.g. 14.2"
              placeholderTextColor={c.pencilSoft}
              keyboardType="numbers-and-punctuation"
              accessibilityLabel="Handicap index"
              style={{ fontFamily: fonts.pencil, fontSize: 32, color: c.pencil, borderBottomWidth: 1, borderBottomColor: c.gridStrong, paddingVertical: 4 }}
            />
            <Body size={13} color={c.printSoft}>
              A plus handicap can be written +2. Our data covers scratch to 25; above 25 we use the 25-handicap figures.
            </Body>
          </View>
        </CardSection>
      ) : (
        <CardSection title="Usual score for 18 holes">
          {TYPICAL_SCORES.map((r, i) => (
            <Row
              key={r.id}
              label={<Body size={16}>{r.label}</Body>}
              value={typical === r.band ? <Tick /> : <View style={{ width: 22 }} />}
              onPress={() => setTypical(r.band)}
              last={i === TYPICAL_SCORES.length - 1}
              accessibilityLabel={`Usually score ${r.label}`}
            />
          ))}
        </CardSection>
      )}

      {band !== null ? (
        <Print color={c.printSoft} align="center">
          You'll be compared with golfers around {bandLabel(band).toLowerCase()}
        </Print>
      ) : null}
      <Button label={cta} disabled={band === null} onPress={() => band !== null && onPick({ band, source: mode })} />
    </View>
  );
}
