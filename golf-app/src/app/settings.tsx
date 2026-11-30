// Settings: your level, how holes are scored, privacy, data sources, reset.

import { router } from "expo-router";
import { useState } from "react";
import { Linking, Switch, View } from "react-native";
import { useAds } from "../ads/AdsProvider";
import { Button } from "../components/Button.tsx";
import { CardSection, Row } from "../components/Card.tsx";
import { Paper } from "../components/Paper.tsx";
import { ScreenHeader } from "../components/ScreenHeader.tsx";
import { Body, Pencil, Print } from "../components/Text.tsx";
import { SOURCES } from "../content/data/stats.ts";
import { bandLabel } from "../engine/band.ts";
import { HandicapPicker } from "../features/HandicapPicker.tsx";
import { useProgress } from "../store/ProgressProvider.tsx";
import { useTheme } from "../theme/useTheme.ts";

export default function Settings() {
  const { c, space } = useTheme();
  const { state, dispatch } = useProgress();
  const ads = useAds();
  const [editing, setEditing] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const s = state.settings;

  const toggle = (label: string, value: boolean, onChange: (v: boolean) => void, last = false) => (
    <Row label={<Print>{label}</Print>} value={<Switch value={value} onValueChange={onChange} trackColor={{ true: c.print, false: c.grid }} accessibilityLabel={label} />} last={last} />
  );

  return (
    <Paper edges={["top", "left", "right", "bottom"]}>
      <ScreenHeader left={{ label: "‹ Done", onPress: () => router.back() }} title="Settings" />

      <CardSection title="Your game">
        <Row label={<Print>Playing as</Print>} value={<Pencil>{state.profile ? bandLabel(state.profile.band) : "—"}</Pencil>} onPress={() => setEditing(!editing)} last={!editing} />
        {editing ? (
          <View style={{ padding: space.md }}>
            <HandicapPicker
              cta="Save"
              onPick={(p) => {
                dispatch({ type: "setProfile", profile: { band: p.band, bandSource: p.source, createdAt: state.profile?.createdAt ?? new Date().toISOString() } });
                setEditing(false);
              }}
            />
          </View>
        ) : null}
      </CardSection>

      <CardSection title="Play">
        {toggle("Ask how sure I am", s.confidenceScoring, (v) => dispatch({ type: "updateSettings", settings: { confidenceScoring: v } }))}
        <Row
          label={<Print>Round length</Print>}
          value={
            <View style={{ flexDirection: "row", gap: space.sm }}>
              {([9, 18] as const).map((n) => (
                <Pencil key={n} size={20} color={s.roundLength === n ? c.pencil : c.pencilSoft} onPress={() => dispatch({ type: "updateSettings", settings: { roundLength: n } })} accessibilityRole="button" accessibilityState={{ selected: s.roundLength === n }}>
                  {n === s.roundLength ? `[${n}]` : `${n}`}
                </Pencil>
              ))}
            </View>
          }
        />
        {toggle("Haptics", s.haptics, (v) => dispatch({ type: "updateSettings", settings: { haptics: v } }), true)}
      </CardSection>

      <CardSection title="Privacy">
        <View style={{ padding: space.md, gap: space.sm }}>
          <Body size={14}>
            Your progress is stored only on this device. Ads appear only on the end-of-round card and at the foot of rules pages — never during play.
          </Body>
          {ads.privacyOptionsRequired ? <Button kind="secondary" label="Ad privacy choices" onPress={() => ads.openPrivacyOptions()} /> : null}
        </View>
      </CardSection>

      <CardSection title="Where the numbers come from">
        {Object.values(SOURCES).map((src, i, all) => (
          <Row key={src.id} label={<Body size={14}>{`${src.dataOwner} data via ${src.publisher}`}</Body>} value={<Print color={c.printSoft}>›</Print>} onPress={() => Linking.openURL(src.url)} last={i === all.length - 1} />
        ))}
      </CardSection>

      <CardSection title="Start again">
        <View style={{ padding: space.md, gap: space.sm }}>
          {confirmReset ? (
            <>
              <Body size={14}>This clears every round, your index and your history on this device. It can't be undone.</Body>
              <Button
                label="Clear my card"
                onPress={() => {
                  dispatch({ type: "reset" });
                  setConfirmReset(false);
                }}
              />
              <Button kind="quiet" label="Cancel" onPress={() => setConfirmReset(false)} />
            </>
          ) : (
            <Button kind="secondary" label="Clear progress…" onPress={() => setConfirmReset(true)} />
          )}
        </View>
      </CardSection>

      <Body size={12} color={c.printSoft}>
        Not affiliated with or endorsed by The R&A or the USGA. Rule references link to the official Rules of Golf.
      </Body>
    </Paper>
  );
}
