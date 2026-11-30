import { Redirect, router, useLocalSearchParams } from "expo-router";
import { Linking, View } from "react-native";
import { SponsorLine } from "../../ads/SponsorLine";
import { Button } from "../../components/Button.tsx";
import { CardSection } from "../../components/Card.tsx";
import { Paper } from "../../components/Paper.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body, Print } from "../../components/Text.tsx";
import { RULES_BOOK } from "../../content/rulesBook.ts";
import { TOPIC_LABELS } from "../../content/types.ts";
import { completedRounds } from "../../store/model.ts";
import { useProgress } from "../../store/ProgressProvider.tsx";
import { useTheme } from "../../theme/useTheme.ts";

export default function RulesTopic() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const { c, space } = useTheme();
  const { state } = useProgress();
  const page = RULES_BOOK.find((p) => p.topic === topic);
  if (!page) return <Redirect href="/rules" />;

  return (
    <Paper>
      <ScreenHeader left={{ label: "‹ Rules book", onPress: () => router.back() }} title={TOPIC_LABELS[page.topic]} />
      <Body size={19}>{page.summary}</Body>
      <CardSection title="Key points">
        {page.points.map((pt, i) => (
          <View key={pt} style={{ flexDirection: "row", gap: space.sm, padding: space.md, borderTopWidth: i ? 1 : 0, borderTopColor: c.grid }}>
            <Print color={c.printSoft}>{i + 1}</Print>
            <Body size={16} style={{ flex: 1 }}>
              {pt}
            </Body>
          </View>
        ))}
      </CardSection>
      <CardSection title="Official text">
        <View style={{ padding: space.md, gap: space.sm }}>
          {page.refs.map((r) => (
            <Print key={r.rule} size={14} accessibilityRole="link" onPress={() => Linking.openURL(r.url)} style={{ textDecorationLine: "underline" }}>
              Rule {r.rule} at randa.org
            </Print>
          ))}
        </View>
      </CardSection>
      <Button kind="secondary" label="Practise this topic" onPress={() => router.push(`/practice/${page.topic}`)} />
      <SponsorLine placement="rules-page-footer" roundsCompleted={completedRounds(state).length} />
    </Paper>
  );
}
