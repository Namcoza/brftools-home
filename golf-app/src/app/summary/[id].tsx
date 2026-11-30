// End of a round: the signed card, what changed, then back to the clubhouse
// or straight out again. The only screen in the round flow that can carry an ad.

import { Redirect, router, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { SponsorLine } from "../../ads/SponsorLine";
import { Button } from "../../components/Button.tsx";
import { CardSection, Row } from "../../components/Card.tsx";
import { ScoreMark } from "../../components/Marks.tsx";
import { Paper } from "../../components/Paper.tsx";
import { Scorecard } from "../../components/Scorecard.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body, Pencil, Print } from "../../components/Text.tsx";
import { scenarioById } from "../../content/index.ts";
import { useScenarios } from "../../content/useScenarios.ts";
import { formatIndex, rulesIndex } from "../../engine/rulesIndex.ts";
import { toPar } from "../../engine/scoring.ts";
import { startRound } from "../../features/play/startRound.ts";
import { completedRounds, roundPar, roundStrokes } from "../../store/model.ts";
import { useProgress } from "../../store/ProgressProvider.tsx";
import { useTheme } from "../../theme/useTheme.ts";

export default function Summary() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { c, space } = useTheme();
  const { state, dispatch } = useProgress();
  const scenarios = useScenarios();
  const round = state.rounds.find((r) => r.id === id);
  if (!round || round.status !== "complete") return <Redirect href="/" />;

  const done = completedRounds(state);
  const toIdx = (rs: typeof done) => rulesIndex(rs.map((r) => ({ finishedAt: r.finishedAt!, strokes: roundStrokes(r), par: roundPar(r) })));
  const after = toIdx(done);
  const before = toIdx(done.filter((r) => r.id !== round.id));
  const strokes = roundStrokes(round);
  const par = roundPar(round);
  const missed = round.results.filter((r) => !r.correct);

  const again = () => {
    const next = startRound(state, dispatch, scenarios);
    if (next) router.replace(`/round/${next}`);
  };

  return (
    <Paper edges={["top", "left", "right", "bottom"]}>
      <ScreenHeader kicker="Card signed" title={`${strokes} · ${toPar(strokes, par)}`} />
      <Scorecard holes={round.holeIds.length} scores={round.results.map((r) => r.strokes)} />

      <CardSection title="Rules index">
        <Row label={<Print>Before</Print>} value={<Pencil>{formatIndex(before)}</Pencil>} />
        <Row label={<Print>Now</Print>} value={<Pencil>{formatIndex(after)}</Pencil>} last />
        {after === null ? (
          <View style={{ padding: space.md, paddingTop: 0 }}>
            <Body size={13} color={c.printSoft}>
              Your index appears after three completed rounds.
            </Body>
          </View>
        ) : null}
      </CardSection>

      {missed.length > 0 ? (
        <CardSection title="Worth another look">
          {missed.map((r, i) => {
            const s = scenarioById(r.scenarioId);
            return (
              <Row
                key={r.scenarioId}
                label={<Body size={15}>{s?.title ?? r.scenarioId}</Body>}
                value={<ScoreMark strokes={r.strokes} size={28} />}
                last={i === missed.length - 1}
              />
            );
          })}
          <View style={{ padding: space.md, paddingTop: space.sm }}>
            <Body size={13} color={c.printSoft}>
              These come back in your next rounds until you get them right.
            </Body>
          </View>
        </CardSection>
      ) : null}

      <View style={{ gap: space.sm }}>
        <Button label="Back to the clubhouse" onPress={() => router.dismissTo("/")} />
        <Button kind="secondary" label="Play another" onPress={again} />
      </View>

      <SponsorLine placement="round-summary" roundsCompleted={done.length} />
    </Paper>
  );
}
