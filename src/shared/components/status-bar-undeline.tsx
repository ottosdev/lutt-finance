// components/StatusBarUnderlay.tsx
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function StatusBarUnderlay({ color = "#7c3aed" /* violeta */ }) {
  const insets = useSafeAreaInsets();
  return <View style={{ height: insets.top, backgroundColor: color }} />;
}