// First run: what the app is, how scoring works, and your level. Three steps,
// then the clubhouse. Nothing here asks for an account.

import { router } from "expo-router";
import { useState } from "react";
import { View } from "react-native";
import { APP_NAME } from "../brand.ts";
import { Button } from "../components/Button.tsx";
import { CardSection } from "../components/Card.tsx";
import { ScoreMark } from "../components/Marks.tsx";
import { Paper } from "../components/Paper.tsx";
import { ScreenHeader } from "../components/ScreenHeader.tsx";
import { Body, Print } from "../components/Text.tsx";
import { HandicapPicker } from "../features/HandicapPicker.tsx";
import { useProgress } from "../store/ProgressProvider.tsx";
import { useTheme } from "../theme/useTheme.ts";

export default function Onboarding() {
  const { c, space } = useTheme();
  const { dispatch } = useProgress();
  const [step, setStep] = useState(0);

  return (
    <Paper edges={["top", "left", "right", "bottom"]}>
      <ScreenHeader kicker={`${step + 1} of 3`} title={step === 0 ? APP_NAME : step === 1 ? "How it scores" : "Your game"} left={step > 0 ? { label: "‹ Back", onPress: () => setStep(step - 1) } : undefined} />

      {step === 0 ? (
        <View style={{ gap: space.lg }}>
          <Body size={20}>Know the Rules. Know your odds.</Body>
          <Body>
            Each round is nine holes of real situations: rulings you'll meet on the course, the odds golfers at your level actually make, and course decisions worked out from the numbers.
          </Body>
          <Body color={c.printSoft}>Built for golfers from first medal to club championship.</Body>
          <Button label="Next" onPress={() => setStep(1)} />
        </View>
      ) : null}

      {step === 1 ? (
        <View style={{ gap: space.lg }}>
          <Body>Every hole is a par 3. Your score goes on the card the way golfers mark one.</Body>
          <CardSection>
            {[
              { s: 2, t: "Birdie — right, and you said you were sure" },
              { s: 3, t: "Par — right" },
              { s: 4, t: "Bogey — wrong" },
              { s: 5, t: "Double — wrong, and you were sure" },
            ].map((r, i) => (
              <View key={r.s} style={{ flexDirection: "row", alignItems: "center", gap: space.md, padding: space.md, borderTopWidth: i ? 1 : 0, borderTopColor: c.grid }}>
                <ScoreMark strokes={r.s} size={36} />
                <Body size={15} style={{ flex: 1 }}>
                  {r.t}
                </Body>
              </View>
            ))}
          </CardSection>
          <Body size={15} color={c.printSoft}>
            Your best recent rounds make up your Rules index — a handicap for what you know.
          </Body>
          <Button label="Next" onPress={() => setStep(2)} />
        </View>
      ) : null}

      {step === 2 ? (
        <View style={{ gap: space.lg }}>
          <Body>We compare your answers with real data for golfers at your level, so be honest — no one else sees it.</Body>
          <HandicapPicker
            cta="Into the clubhouse"
            onPick={(p) => {
              dispatch({ type: "setProfile", profile: { band: p.band, bandSource: p.source, createdAt: new Date().toISOString() } });
              router.replace("/");
            }}
          />
          <Print size={11} color={c.printSoft} align="center">
            Your progress stays on this device
          </Print>
        </View>
      ) : null}
    </Paper>
  );
}
