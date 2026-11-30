// Web preview: mulligans are offered free so the flow can be reviewed.
export function useMulligan(mulliganUsedThisRound: boolean, onEarned: () => void) {
  return { available: !mulliganUsedThisRound, free: true, take: onEarned };
}
