import { useColorScheme } from "react-native";
import { dark, fonts, light, space, type Palette } from "./tokens.ts";

export interface Theme {
  c: Palette;
  fonts: typeof fonts;
  space: typeof space;
  scheme: "light" | "dark";
}

export function useTheme(): Theme {
  const scheme = useColorScheme() === "dark" ? "dark" : "light";
  return { c: scheme === "dark" ? dark : light, fonts, space, scheme };
}
