// A practice session on one topic: holes keep coming until you stop.

import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import { View } from "react-native";
import { Button } from "../../components/Button.tsx";
import { Paper } from "../../components/Paper.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body, Print } from "../../components/Text.tsx";
import { scenarioById } from "../../content/index.ts";
import { TOPIC_LABELS, type Topic } from "../../content/types.ts";
import { useScenarios } from "../../content/useScenarios.ts";
import { buildRound } from "../../engine/round.ts";
import { HolePlayer } from "../../features/play/HolePlayer.tsx";
import { useProgress } from "../../store/ProgressProvider.tsx";
import { useTheme } from "../../theme/useTheme.ts";

export default function PracticeTopic() {
  const { topic } = useLocalSearchParams<{ topic: Topic }>();
  const { c, space } = useTheme();
  const { state, dispatch } = useProgress();
  const scenarios = useScenarios();
  const band = state.profile?.band ?? 15;
  const [seed] = useState(() => Math.floor(Math.random() * 2 ** 31));
  const queue = useMemo(() => buildRound(scenarios, { band, holes: 50, seed, stats: state.stats, topics: [topic] }), [scenarios, band, seed, topic]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [tally, setTally] = useState({ right: 0, played: 0 });

  const id = queue[i % Math.max(queue.length, 1)];
  const scenario = id ? scenarioById(id) : undefined;
  const label = TOPIC_LABELS[topic] ?? "Practice";

  return (
    <Paper
      footer={
        answered ? (
          <Button
            label="Next ball"
            onPress={() => {
              setAnswered(false);
              setI((n) => n + 1);
            }}
          />
        ) : undefined
      }
    >
      <ScreenHeader
        left={{ label: "‹ Practice ground", onPress: () => router.back() }}
        title={label}
        right={<Print color={c.printSoft}>{tally.played ? `${tally.right}/${tally.played} right` : ""}</Print>}
      />
      {scenario ? (
        <HolePlayer
          key={`${i}`}
          scenario={scenario}
          band={band}
          seed={seed}
          holeIndex={i}
          confidenceScoring={false}
          haptics={state.settings.haptics}
          onScored={(r) => {
            dispatch({ type: "practiceAnswer", scenarioId: r.scenarioId, correct: r.correct, at: new Date().toISOString() });
            setTally((t) => ({ right: t.right + (r.correct ? 1 : 0), played: t.played + 1 }));
            setAnswered(true);
          }}
        />
      ) : (
        <View style={{ gap: space.md }}>
          <Body>Nothing to practise here yet.</Body>
        </View>
      )}
      {queue.length > 0 && i > 0 && i % queue.length === 0 ? (
        <Body size={13} color={c.printSoft}>
          You've been through every hole in this topic. Going round again.
        </Body>
      ) : null}
    </Paper>
  );
}
