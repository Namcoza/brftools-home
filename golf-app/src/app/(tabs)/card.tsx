// My card: your index, past rounds, and where you're strong or weak.

import { router } from "expo-router";
import { View } from "react-native";
import { CardSection, Row } from "../../components/Card.tsx";
import { Paper } from "../../components/Paper.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body, Pencil, Print, Title } from "../../components/Text.tsx";
import { TOPIC_LABELS, type Topic } from "../../content/types.ts";
import { useScenarios } from "../../content/useScenarios.ts";
import { bandLabel } from "../../engine/band.ts";
import { formatIndex, rulesIndex } from "../../engine/rulesIndex.ts";
import { toPar } from "../../engine/scoring.ts";
import { completedRounds, roundPar, roundStrokes, topicAccuracy } from "../../store/model.ts";
import { useProgress } from "../../store/ProgressProvider.tsx";
import { useTheme } from "../../theme/useTheme.ts";

export default function MyCard() {
  const { c, space } = useTheme();
  const { state } = useProgress();
  const scenarios = useScenarios();
  const done = completedRounds(state);
  const index = rulesIndex(done.map((r) => ({ finishedAt: r.finishedAt!, strokes: roundStrokes(r), par: roundPar(r) })));
  const history = state.rounds.filter((r) => r.mode === "round" && r.status !== "in-progress").slice(0, 20);
  const topics = [...new Set(scenarios.map((s) => s.topic))] as Topic[];
  const rows = topics
    .map((t) => ({ t, ...topicAccuracy(state, scenarios.filter((s) => s.topic === t).map((s) => s.id)) }))
    .filter((r) => r.seen > 0)
    .sort((a, b) => a.correct / a.seen - b.correct / b.seen);

  return (
    <Paper>
      <ScreenHeader kicker={state.profile ? `Playing as ${bandLabel(state.profile.band).toLowerCase()}` : undefined} title="My card" />

      <CardSection title="Rules index">
        <View style={{ padding: space.lg, alignItems: "center", gap: 4 }}>
          <Title size={48}>{formatIndex(index)}</Title>
          <Body size={13} color={c.printSoft} align="center">
            {index === null
              ? `Complete ${Math.max(0, 3 - done.length)} more round${3 - done.length === 1 ? "" : "s"} to get an index.`
              : "Average of your best recent rounds against par. Lower is better; a plus figure beats scratch."}
          </Body>
        </View>
      </CardSection>

      <CardSection title="Rounds" right={<Print color={c.printSoft}>{`${done.length} complete`}</Print>}>
        {history.length === 0 ? (
          <View style={{ padding: space.md }}>
            <Body size={15} color={c.printSoft}>
              No rounds yet. Tee off from the clubhouse.
            </Body>
          </View>
        ) : (
          history.map((r, i) => (
            <Row
              key={r.id}
              label={<Print color={r.status === "retired" ? c.printSoft : c.print}>{new Date(r.startedAt).toLocaleDateString(undefined, { day: "numeric", month: "short" })}{r.status === "retired" ? " · retired" : ""}</Print>}
              value={<Pencil>{r.status === "complete" ? `${roundStrokes(r)} (${toPar(roundStrokes(r), roundPar(r))})` : `${r.results.length}/${r.holeIds.length}`}</Pencil>}
              onPress={() => router.push(`/history/${r.id}`)}
              last={i === history.length - 1}
            />
          ))
        )}
      </CardSection>

      {rows.length > 0 ? (
        <CardSection title="By topic" right={<Print color={c.printSoft}>Weakest first</Print>}>
          {rows.map((r, i) => (
            <Row key={r.t} label={<Body size={15}>{TOPIC_LABELS[r.t]}</Body>} value={<Pencil>{`${Math.round((r.correct / r.seen) * 100)}%`}</Pencil>} onPress={() => router.push(`/practice/${r.t}`)} last={i === rows.length - 1} />
          ))}
        </CardSection>
      ) : null}
    </Paper>
  );
}
