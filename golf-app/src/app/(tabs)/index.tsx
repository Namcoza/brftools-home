// Clubhouse: home. Start or continue a round, play today's hole, see your index.

import { router } from "expo-router";
import { View } from "react-native";
import { Button } from "../../components/Button.tsx";
import { CardSection, Row } from "../../components/Card.tsx";
import { Paper } from "../../components/Paper.tsx";
import { Scorecard } from "../../components/Scorecard.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body, Pencil, Print } from "../../components/Text.tsx";
import { APP_NAME } from "../../brand.ts";
import { useScenarios } from "../../content/useScenarios.ts";
import { bandLabel } from "../../engine/band.ts";
import { formatIndex, rulesIndex } from "../../engine/rulesIndex.ts";
import { startDaily, startRound } from "../../features/play/startRound.ts";
import { completedRounds, inProgressRound, roundPar, roundStrokes } from "../../store/model.ts";
import { useProgress } from "../../store/ProgressProvider.tsx";
import { useTheme } from "../../theme/useTheme.ts";

export default function Clubhouse() {
  const { c, space } = useTheme();
  const { state, dispatch } = useProgress();
  const scenarios = useScenarios();
  const current = inProgressRound(state);
  const done = completedRounds(state);
  const index = rulesIndex(done.map((r) => ({ finishedAt: r.finishedAt!, strokes: roundStrokes(r), par: roundPar(r) })));
  const today = new Date().toISOString().slice(0, 10);
  const todaysDaily = state.rounds.find((r) => r.id === `daily-${today}`);
  const dailyDone = state.daily.lastDate === today || (todaysDaily !== undefined && todaysDaily.status !== "in-progress");

  const play = () => {
    const id = startRound(state, dispatch, scenarios);
    if (id) router.push(`/round/${id}`);
  };
  const daily = () => {
    const id = startDaily(state, dispatch, scenarios);
    if (id) router.push(`/round/${id}`);
  };

  return (
    <Paper>
      <ScreenHeader
        kicker={new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" })}
        title={APP_NAME}
        right={
          <Print color={c.printSoft} onPress={() => router.push("/settings")} accessibilityRole="button" accessibilityLabel="Settings">
            Settings
          </Print>
        }
      />

      {current ? (
        <CardSection title="Round in progress" right={<Print color={c.printSoft}>{`Hole ${current.results.length + 1} of ${current.holeIds.length}`}</Print>}>
          <View style={{ padding: space.md, gap: space.md }}>
            <Scorecard holes={current.holeIds.length} scores={current.holeIds.map((_, i) => current.results[i]?.strokes ?? null)} current={current.results.length} compact />
            <Button label="Continue round" onPress={() => router.push(`/round/${current.id}`)} />
          </View>
        </CardSection>
      ) : (
        <CardSection title={`${state.settings.roundLength} holes`}>
          <View style={{ padding: space.md, gap: space.md }}>
            <Body>Rules, odds and course decisions, scored like a round. Par is 3 a hole.</Body>
            <Button label={`Tee off · ${state.settings.roundLength} holes`} onPress={play} />
          </View>
        </CardSection>
      )}

      <CardSection title="Hole of the day" right={state.daily.streak > 0 ? <Pencil size={16}>{`${state.daily.streak}-day run`}</Pencil> : undefined}>
        <View style={{ padding: space.md, gap: space.md }}>
          <Body size={15}>One hole, the same for every golfer at your level today.</Body>
          <Button kind="secondary" label={dailyDone ? "Played today" : "Play today's hole"} disabled={dailyDone} onPress={daily} />
        </View>
      </CardSection>

      <CardSection title="Your card">
        <Row label={<Print>Playing as</Print>} value={<Pencil>{state.profile ? bandLabel(state.profile.band) : "—"}</Pencil>} onPress={() => router.push("/settings")} accessibilityLabel="Change handicap" />
        <Row label={<Print>Rules index</Print>} value={<Pencil>{formatIndex(index)}</Pencil>} onPress={() => router.push("/card")} />
        <Row label={<Print>Rounds completed</Print>} value={<Pencil>{done.length}</Pencil>} last />
      </CardSection>
    </Paper>
  );
}
