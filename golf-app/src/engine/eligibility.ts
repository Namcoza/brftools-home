// Whether a scenario can be played at a given handicap band.

import { getStat, isUsable, statValue } from "../content/data/stats.ts";
import type { HandicapBand, Scenario } from "../content/types.ts";

export function isPlayable(s: Scenario, band: HandicapBand): boolean {
  switch (s.kind) {
    case "rule":
      return true;
    case "odds": {
      const stat = getStat(s.statKey);
      return isUsable(stat) && statValue(s.statKey, band) !== null;
    }
    case "decision":
      return s.options.every((o) =>
        o.outcomes.every((out) => isUsable(getStat(out.leave.putt)) && statValue(out.leave.putt, band) !== null),
      );
  }
}
