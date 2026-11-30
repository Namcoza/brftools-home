// Web preview: shows where the sponsor line sits, so layouts can be reviewed
// without the native SDK. Never shipped to users (web is design preview only).

import { View } from "react-native";
import { Body, Print } from "../components/Text.tsx";
import { useTheme } from "../theme/useTheme.ts";
import { decideAd, type Placement } from "./policy.ts";

export function SponsorLine({ placement, roundsCompleted }: { placement: Placement; roundsCompleted: number }) {
  const { c, space } = useTheme();
  const d = decideAd({ placement, roundsCompleted, inRound: false, mulliganUsedThisRound: false, adsRemoved: false, adsReady: true });
  if (!d.show) return null;
  return (
    <View style={{ borderWidth: 1, borderColor: c.grid, borderStyle: "dashed", padding: space.md, gap: 4 }}>
      <Print size={11} color={c.printSoft}>
        Advertisement
      </Print>
      <Body size={13} color={c.pencilSoft}>
        Native ad slot ({placement}). Shown after {2} completed rounds; never during a round.
      </Body>
    </View>
  );
}
