// A round in play. One hole at a time; the card at the top fills in as you go.
//
// Leaving: "Leave" asks whether to keep the round for later (it stays on the
// Clubhouse as "Continue round") or retire from it (kept on your card as an
// incomplete round, doesn't count towards your index). Every answer is saved
// the moment it's revealed, so closing the app never loses a hole.

import { Redirect, router } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";
import { useMulligan } from "../../ads/useMulligan";
import { Button } from "../../components/Button.tsx";
import { CardSection } from "../../components/Card.tsx";
import { Paper } from "../../components/Paper.tsx";
import { Scorecard } from "../../components/Scorecard.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body, Print } from "../../components/Text.tsx";
import { scenarioById } from "../../content/index.ts";
import { HOLE_PAR } from "../../engine/scoring.ts";
import type { HoleResult } from "../../store/model.ts";
import { useProgress } from "../../store/ProgressProvider.tsx";
import { useTheme } from "../../theme/useTheme.ts";
import { HolePlayer } from "./HolePlayer.tsx";

export function RoundPlayer({ roundId }: { roundId: string }) {
  const { c, space } = useTheme();
  const { state, dispatch } = useProgress();
  const round = state.rounds.find((r) => r.id === roundId);
  const [revealed, setRevealed] = useState<number | null>(null);
  const [replaying, setReplaying] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const takeMulligan = useCallback(() => {
    setReplaying(true);
    setAttempt((a) => a + 1);
  }, []);
  const mulligan = useMulligan(round?.mulliganUsed ?? true, takeMulligan);

  if (!round) return <Redirect href="/" />;
  const isDaily = round.mode === "daily";
  const holeIndex = revealed ?? round.results.length;
  if (holeIndex >= round.holeIds.length) return <Redirect href={isDaily ? "/" : `/summary/${round.id}`} />;
  const scenario = scenarioById(round.holeIds[holeIndex]!);
  if (!scenario) return <Redirect href="/" />;
  const last = holeIndex === round.holeIds.length - 1;
  const result = revealed !== null ? round.results[revealed] : undefined;
  const now = () => new Date().toISOString();

  const onScored = (r: HoleResult) => {
    if (replaying) {
      dispatch({ type: "mulligan", roundId: round.id, result: r, at: now() });
      setReplaying(false);
    } else {
      dispatch({ type: "answerHole", roundId: round.id, result: r, at: now() });
    }
    setRevealed(holeIndex);
  };

  const next = () => {
    setRevealed(null);
    if (last) {
      if (isDaily) router.dismissTo("/");
      else router.replace(`/summary/${round.id}`);
    }
  };

  const leave = (retire: boolean) => {
    if (retire) dispatch({ type: "retireRound", roundId: round.id, at: now() });
    router.dismissTo("/");
  };

  const canMulligan = !isDaily && result && result.strokes > HOLE_PAR && !round.mulliganUsed && !replaying && mulligan.available;

  return (
    <Paper
      footer={
        revealed !== null && !replaying ? (
          <View style={{ gap: space.sm }}>
            {canMulligan ? (
              <Body size={13} color={c.printSoft}>
                {mulligan.free ? "Replay this hole once. Best you can score is par." : "Watch a short ad to replay this hole once. Best you can score is par."}
              </Body>
            ) : null}
            {canMulligan ? (
              <Button
                kind="secondary"
                label={mulligan.free ? "Take your mulligan" : "Mulligan · watch ad"}
                hint="Replay this hole. Best possible score is par. One per round."
                onPress={mulligan.take}
              />
            ) : null}
            <Button label={last ? (isDaily ? "Back to the clubhouse" : "Sign the card") : "Next hole"} onPress={next} />
          </View>
        ) : undefined
      }
    >
      <ScreenHeader
        left={{ label: "Leave", onPress: () => setConfirmLeave(true), a11y: "Leave round" }}
        title={isDaily ? "Hole of the day" : `Hole ${holeIndex + 1}`}
        right={<Print color={c.printSoft}>{isDaily ? "Par 3" : `of ${round.holeIds.length} · Par 3`}</Print>}
      />

      {confirmLeave ? (
        <CardSection title="Leave this round?">
          <View style={{ padding: space.md, gap: space.sm }}>
            <Body size={15}>Your answers so far are saved.</Body>
            {!isDaily ? <Button label="Keep it for later" onPress={() => leave(false)} /> : null}
            <Button kind="secondary" label={isDaily ? "Leave" : "Retire from round"} onPress={() => leave(true)} />
            <Button kind="quiet" label="Keep playing" onPress={() => setConfirmLeave(false)} />
          </View>
        </CardSection>
      ) : null}

      {!isDaily ? (
        <Scorecard holes={round.holeIds.length} scores={round.holeIds.map((_, i) => round.results[i]?.strokes ?? null)} current={holeIndex} compact />
      ) : null}

      {replaying ? (
        <Print color={c.flag} accessibilityLiveRegion="polite">
          Mulligan — best you can score is par
        </Print>
      ) : null}

      <HolePlayer
        key={`${holeIndex}-${attempt}`}
        scenario={scenario}
        band={round.band}
        seed={round.seed + attempt}
        holeIndex={holeIndex}
        confidenceScoring={state.settings.confidenceScoring}
        haptics={state.settings.haptics}
        onScored={onScored}
      />
    </Paper>
  );
}
