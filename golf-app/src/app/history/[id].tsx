import { Redirect, router, useLocalSearchParams } from "expo-router";
import { CardSection, Row } from "../../components/Card.tsx";
import { ScoreMark } from "../../components/Marks.tsx";
import { Paper } from "../../components/Paper.tsx";
import { Scorecard } from "../../components/Scorecard.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body } from "../../components/Text.tsx";
import { scenarioById } from "../../content/index.ts";
import { useProgress } from "../../store/ProgressProvider.tsx";

export default function PastRound() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state } = useProgress();
  const round = state.rounds.find((r) => r.id === id);
  if (!round) return <Redirect href="/card" />;
  return (
    <Paper>
      <ScreenHeader left={{ label: "‹ My card", onPress: () => router.back() }} title={new Date(round.startedAt).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })} />
      <Scorecard holes={round.holeIds.length} scores={round.holeIds.map((_, i) => round.results[i]?.strokes ?? null)} />
      <CardSection title="Holes">
        {round.results.map((r, i) => (
          <Row key={r.scenarioId} label={<Body size={15}>{`${i + 1}. ${scenarioById(r.scenarioId)?.title ?? r.scenarioId}${r.mulligan ? " (mulligan)" : ""}`}</Body>} value={<ScoreMark strokes={r.strokes} size={28} />} last={i === round.results.length - 1} />
        ))}
      </CardSection>
    </Paper>
  );
}
