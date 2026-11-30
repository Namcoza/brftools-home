// Practice ground: pick a topic and hit balls. Nothing here counts towards
// your index, but every answer feeds the "worth another look" memory.

import { router } from "expo-router";
import { CardSection, Row } from "../../components/Card.tsx";
import { Paper } from "../../components/Paper.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body, Pencil, Print } from "../../components/Text.tsx";
import { TOPIC_LABELS } from "../../content/types.ts";
import { useScenarios } from "../../content/useScenarios.ts";
import { isPlayable } from "../../engine/eligibility.ts";
import { topicAccuracy } from "../../store/model.ts";
import { useProgress } from "../../store/ProgressProvider.tsx";
import { useTheme } from "../../theme/useTheme.ts";

export default function Practice() {
  const { c } = useTheme();
  const { state } = useProgress();
  const scenarios = useScenarios();
  const band = state.profile?.band ?? 15;
  const topics = [...new Set(scenarios.filter((s) => isPlayable(s, band)).map((s) => s.topic))];

  return (
    <Paper>
      <ScreenHeader kicker="No score kept" title="Practice ground" />
      <Body color={c.printSoft}>Choose a topic. Practise as long as you like; your index isn't affected.</Body>
      <CardSection title="Topic" right={<Print color={c.printSoft}>Right / seen</Print>}>
        {topics.map((t, i) => {
          const ids = scenarios.filter((s) => s.topic === t).map((s) => s.id);
          const acc = topicAccuracy(state, ids);
          return (
            <Row
              key={t}
              label={<Body size={16}>{TOPIC_LABELS[t]}</Body>}
              value={<Pencil size={18}>{acc.seen ? `${acc.correct}/${acc.seen}` : ""}</Pencil>}
              onPress={() => router.push(`/practice/${t}`)}
              last={i === topics.length - 1}
            />
          );
        })}
      </CardSection>
    </Paper>
  );
}
