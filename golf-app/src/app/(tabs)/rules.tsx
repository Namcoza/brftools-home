// Rules book: short notes by topic, each linking to the official text.

import { router } from "expo-router";
import { CardSection, Row } from "../../components/Card.tsx";
import { Paper } from "../../components/Paper.tsx";
import { ScreenHeader } from "../../components/ScreenHeader.tsx";
import { Body } from "../../components/Text.tsx";
import { RULES_BOOK } from "../../content/rulesBook.ts";
import { TOPIC_LABELS } from "../../content/types.ts";
import { useTheme } from "../../theme/useTheme.ts";

export default function RulesBook() {
  const { c } = useTheme();
  return (
    <Paper>
      <ScreenHeader kicker="Rules of Golf 2023" title="Rules book" />
      <Body color={c.printSoft}>Plain-English notes to get you started. The official Rules always take precedence.</Body>
      <CardSection title="Contents">
        {RULES_BOOK.map((p, i) => (
          <Row key={p.topic} label={<Body size={16}>{TOPIC_LABELS[p.topic]}</Body>} value={<Body color={c.printSoft}>›</Body>} onPress={() => router.push(`/rules/${p.topic}`)} last={i === RULES_BOOK.length - 1} />
        ))}
      </CardSection>
      <Body size={13} color={c.printSoft}>
        The Rules of Golf are written by The R&A and the USGA. This app is independent and not endorsed by either. The next edition of the Rules is due on 1 January 2028.
      </Body>
    </Paper>
  );
}
