// Plays one hole: shows the scenario, takes the answer, reveals the ruling or
// the data, and reports a scored result. Used by rounds, the hole of the day
// and practice.

import * as Haptics from "expo-haptics";
import { useMemo, useState } from "react";
import { Linking, Platform, View } from "react-native";
import { Button } from "../../components/Button.tsx";
import { CardSection } from "../../components/Card.tsx";
import { Choice, type ChoiceState } from "../../components/Choice.tsx";
import { ScoreMark } from "../../components/Marks.tsx";
import { Body, Pencil, Print } from "../../components/Text.tsx";
import { getStat, SOURCES, statValue } from "../../content/data/stats.ts";
import { TOPIC_LABELS, type HandicapBand, type Scenario } from "../../content/types.ts";
import { bandLabel } from "../../engine/band.ts";
import { rankOptions } from "../../engine/decision.ts";
import { choiceOrder } from "../../engine/round.ts";
import { scoreDecisionHole, scoreName, scoreOddsHole, scoreRuleHole, type Confidence } from "../../engine/scoring.ts";
import type { HoleResult } from "../../store/model.ts";
import { useTheme } from "../../theme/useTheme.ts";
import { OddsPicker } from "./OddsPicker.tsx";

const LETTERS = ["A", "B", "C", "D"];

export interface HolePlayerProps {
  scenario: Scenario;
  band: HandicapBand;
  seed: number;
  holeIndex: number;
  confidenceScoring: boolean;
  haptics: boolean;
  /** Called once, when the answer is revealed. */
  onScored: (result: HoleResult) => void;
}

export function HolePlayer(props: HolePlayerProps) {
  const { scenario } = props;
  const { c, space } = useTheme();
  return (
    <View style={{ gap: space.lg }}>
      <View style={{ gap: space.sm }}>
        <Print color={c.printSoft}>{TOPIC_LABELS[scenario.topic]}</Print>
        <Body size={22} style={{ fontFamily: "BarlowCondensed_600SemiBold", letterSpacing: 0.3 }}>
          {scenario.title}
        </Body>
        <Body>{scenario.situation}</Body>
        {scenario.kind === "rule" && scenario.format ? (
          <Print size={11} color={c.printSoft}>
            Format: {scenario.format} play
          </Print>
        ) : null}
      </View>
      {scenario.kind === "rule" ? <RuleHole {...props} scenario={scenario} /> : null}
      {scenario.kind === "odds" ? <OddsHole {...props} scenario={scenario} /> : null}
      {scenario.kind === "decision" ? <DecisionHole {...props} scenario={scenario} /> : null}
    </View>
  );
}

function buzz(enabled: boolean, good: boolean) {
  if (!enabled || Platform.OS === "web") return;
  Haptics.notificationAsync(good ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning).catch(() => {});
}

// ── Rules ──────────────────────────────────────────────────────────────────

function RuleHole({ scenario, seed, holeIndex, confidenceScoring, haptics, onScored }: HolePlayerProps & { scenario: Extract<Scenario, { kind: "rule" }> }) {
  const { space } = useTheme();
  const [picked, setPicked] = useState<string | null>(null);
  const [phase, setPhase] = useState<"answer" | "confidence" | "reveal">("answer");
  const [strokes, setStrokes] = useState<number | null>(null);
  const order = useMemo(() => choiceOrder(scenario.choices.map((ch) => ch.id), seed, holeIndex), [scenario, seed, holeIndex]);
  const choices = order.map((id) => scenario.choices.find((ch) => ch.id === id)!);

  const reveal = (confidence: Confidence | null) => {
    if (!picked) return;
    const correct = picked === scenario.answerId;
    const s = scoreRuleHole(correct, confidence);
    setStrokes(s);
    setPhase("reveal");
    buzz(haptics, correct);
    onScored({ scenarioId: scenario.id, kind: "rule", answer: picked, confidence, strokes: s, correct, mulligan: false });
  };

  const stateFor = (id: string): ChoiceState => {
    if (phase !== "reveal") return picked === id ? "selected" : "idle";
    if (id === scenario.answerId) return picked === id ? "correct" : "missed";
    return picked === id ? "wrong" : "idle";
  };

  return (
    <View style={{ gap: space.lg }}>
      <View style={{ gap: space.sm }} accessibilityRole="radiogroup">
        {choices.map((ch, i) => (
          <Choice key={ch.id} letter={LETTERS[i]!} text={ch.text} state={stateFor(ch.id)} disabled={phase !== "answer"} onPress={() => setPicked(ch.id)} />
        ))}
      </View>

      {phase === "answer" ? (
        <Button label={confidenceScoring ? "Pencil it in" : "Check the ruling"} disabled={!picked} onPress={() => (confidenceScoring ? setPhase("confidence") : reveal(null))} />
      ) : null}

      {phase === "confidence" ? (
        <CardSection title="How sure are you?">
          <View style={{ padding: space.md, gap: space.sm }}>
            <Body size={14}>Sure and right is a birdie. Sure and wrong is a double bogey.</Body>
            <View style={{ flexDirection: "row", gap: space.sm }}>
              {(["sure", "think", "guess"] as const).map((k) => (
                <View key={k} style={{ flex: 1 }}>
                  <Button kind={k === "sure" ? "primary" : "secondary"} label={k === "sure" ? "Sure" : k === "think" ? "Think so" : "Guessing"} onPress={() => reveal(k)} />
                </View>
              ))}
            </View>
          </View>
        </CardSection>
      ) : null}

      {phase === "reveal" && strokes !== null ? (
        <Verdict strokes={strokes} heading={picked === scenario.answerId ? "Correct" : "Not quite"} good={picked === scenario.answerId}>
          <Body>{scenario.explanation}</Body>
          <View style={{ gap: 4 }}>
            {scenario.refs.map((r) => (
              <Print key={r.rule} size={13} onPress={() => Linking.openURL(r.url)} accessibilityRole="link" style={{ textDecorationLine: "underline" }}>
                {r.rule.startsWith("Rules") ? r.rule : `Rule ${r.rule}`} — read the official text
              </Print>
            ))}
          </View>
        </Verdict>
      ) : null}
    </View>
  );
}

// ── Odds ───────────────────────────────────────────────────────────────────

function OddsHole({ scenario, band, haptics, onScored }: HolePlayerProps & { scenario: Extract<Scenario, { kind: "odds" }> }) {
  const { c, space } = useTheme();
  const [guess, setGuess] = useState<number | null>(null);
  const [strokes, setStrokes] = useState<number | null>(null);
  const actual = statValue(scenario.statKey, band) ?? 0;
  const stat = getStat(scenario.statKey);
  const source = SOURCES[stat.sourceId]!;

  const reveal = () => {
    if (guess === null) return;
    const s = scoreOddsHole(guess, actual);
    setStrokes(s);
    buzz(haptics, s <= 3);
    onScored({ scenarioId: scenario.id, kind: "odds", answer: guess, confidence: null, strokes: s, correct: s <= 3, mulligan: false });
  };

  return (
    <View style={{ gap: space.lg }}>
      <Print color={c.printSoft}>Golfers at {bandLabel(band).toLowerCase()}</Print>
      <OddsPicker value={guess} onChange={setGuess} disabled={strokes !== null} actual={strokes !== null ? actual : undefined} />
      {strokes === null ? <Button label="Pencil it in" disabled={guess === null} onPress={reveal} /> : null}
      {strokes !== null ? (
        <Verdict strokes={strokes} heading={`${actual}%`} good={strokes <= 3}>
          <Body>
            You said {guess}%. {stat.label} at {bandLabel(band).toLowerCase()}: {actual}%.
          </Body>
          <Body>{scenario.explanation}</Body>
          <BandTable statKey={scenario.statKey} band={band} />
          <Body size={13} color={c.printSoft}>
            Source: {source.dataOwner} data, published by {source.publisher}.
          </Body>
        </Verdict>
      ) : null}
    </View>
  );
}

/** The whole row of published figures, so the player sees where they sit. */
function BandTable({ statKey, band }: { statKey: string; band: HandicapBand }) {
  const { c } = useTheme();
  const stat = getStat(statKey);
  const bands = [0, 5, 10, 15, 20, 25] as const;
  return (
    <View style={{ flexDirection: "row", borderWidth: 1, borderColor: c.gridStrong }}>
      {bands.map((b, i) => (
        <View key={b} style={{ flex: 1, borderLeftWidth: i ? 1 : 0, borderLeftColor: c.grid, backgroundColor: b === band ? c.paperShade : "transparent" }}>
          <View style={{ height: 26, alignItems: "center", justifyContent: "center", borderBottomWidth: 1, borderBottomColor: c.grid }}>
            <Print size={11} color={c.printSoft}>
              {b === 0 ? "Scr" : b}
            </Print>
          </View>
          <View style={{ height: 30, alignItems: "center", justifyContent: "center" }}>
            <Print size={14}>{stat.values[b] !== undefined ? `${stat.values[b]}` : "–"}</Print>
          </View>
        </View>
      ))}
    </View>
  );
}

// ── Decisions ──────────────────────────────────────────────────────────────

function DecisionHole({ scenario, band, haptics, onScored }: HolePlayerProps & { scenario: Extract<Scenario, { kind: "decision" }> }) {
  const { c, space } = useTheme();
  const [picked, setPicked] = useState<string | null>(null);
  const [strokes, setStrokes] = useState<number | null>(null);
  const ranked = useMemo(() => rankOptions(scenario, band), [scenario, band]);
  const best = ranked[0]!;

  const reveal = () => {
    if (!picked) return;
    const chosen = ranked.find((r) => r.optionId === picked)!;
    const s = scoreDecisionHole(chosen.expected, best.expected);
    setStrokes(s);
    buzz(haptics, s <= 3);
    onScored({ scenarioId: scenario.id, kind: "decision", answer: picked, confidence: null, strokes: s, correct: s <= 3, mulligan: false });
  };

  const stateFor = (id: string): ChoiceState => {
    if (strokes === null) return picked === id ? "selected" : "idle";
    if (id === best.optionId) return picked === id ? "correct" : "missed";
    return picked === id ? "wrong" : "idle";
  };

  return (
    <View style={{ gap: space.lg }}>
      <View style={{ gap: space.sm }} accessibilityRole="radiogroup">
        {scenario.options.map((o, i) => (
          <Choice key={o.id} letter={LETTERS[i]!} text={o.text} state={stateFor(o.id)} disabled={strokes !== null} onPress={() => setPicked(o.id)} />
        ))}
      </View>
      {strokes === null ? <Button label="Play it" disabled={!picked} onPress={reveal} /> : null}
      {strokes !== null ? (
        <Verdict strokes={strokes} heading={picked === best.optionId ? "Good call" : "The numbers disagree"} good={strokes <= 3}>
          <View style={{ borderWidth: 1, borderColor: c.gridStrong }}>
            {ranked.map((r, i) => (
              <View key={r.optionId} style={{ flexDirection: "row", justifyContent: "space-between", padding: space.sm, borderTopWidth: i ? 1 : 0, borderTopColor: c.grid }}>
                <Body size={15}>{scenario.options.find((o) => o.id === r.optionId)!.text}</Body>
                <Print size={15}>{r.expected.toFixed(2)}</Print>
              </View>
            ))}
          </View>
          <Body size={13} color={c.printSoft}>
            Expected strokes to hole out at {bandLabel(band).toLowerCase()}, from published make percentages.
          </Body>
          <Body>{scenario.explanation}</Body>
          <View style={{ gap: 2 }}>
            <Print size={11} color={c.printSoft}>
              Assumes
            </Print>
            {scenario.assumptions.map((a) => (
              <Body key={a} size={13} color={c.printSoft}>
                · {a}
              </Body>
            ))}
          </View>
        </Verdict>
      ) : null}
    </View>
  );
}

// ── Shared ─────────────────────────────────────────────────────────────────

function Verdict({ strokes, heading, good, children }: { strokes: number; heading: string; good: boolean; children: React.ReactNode }) {
  const { c, space } = useTheme();
  const name = scoreName(strokes);
  return (
    <CardSection
      title={heading}
      right={
        <View style={{ flexDirection: "row", alignItems: "center", gap: 6 }}>
          <Pencil size={15} color={good ? c.fairway : c.flag}>
            {name === "double" ? "double bogey" : name}
          </Pencil>
        </View>
      }
    >
      <View style={{ padding: space.md, gap: space.md }} accessibilityLiveRegion="polite">
        <View style={{ flexDirection: "row", alignItems: "center", gap: space.md }}>
          <ScoreMark strokes={strokes} size={44} />
          <Print color={c.printSoft}>Par 3</Print>
        </View>
        {children}
      </View>
    </CardSection>
  );
}
