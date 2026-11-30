import { useLocalSearchParams } from "expo-router";
import { RoundPlayer } from "../../features/play/RoundPlayer.tsx";

export default function RoundScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <RoundPlayer roundId={id} />;
}
