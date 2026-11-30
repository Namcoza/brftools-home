import type { ReactNode } from "react";
import { Text, type TextProps, type TextStyle } from "react-native";
import { useTheme } from "../theme/useTheme.ts";

type Props = TextProps & { children: ReactNode; color?: string; size?: number; align?: TextStyle["textAlign"] };

/** Printed card text: headings and labels. Uppercase, tracked. */
export function Print({ children, color, size = 13, align, style, ...rest }: Props) {
  const { c, fonts } = useTheme();
  return (
    <Text
      {...rest}
      style={[
        { fontFamily: fonts.print, fontSize: size, letterSpacing: size * 0.08, color: color ?? c.print, textTransform: "uppercase", textAlign: align },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

/** Large printed title, e.g. the club name at the top of a card. */
export function Title({ children, color, size = 28, align, style, ...rest }: Props) {
  const { c, fonts } = useTheme();
  return (
    <Text
      accessibilityRole="header"
      {...rest}
      style={[{ fontFamily: fonts.print, fontSize: size, letterSpacing: 1, color: color ?? c.print, textTransform: "uppercase", textAlign: align }, style]}
    >
      {children}
    </Text>
  );
}

/** Readable body copy for scenarios and explanations. */
export function Body({ children, color, size = 17, align, style, ...rest }: Props) {
  const { c, fonts } = useTheme();
  return (
    <Text {...rest} style={[{ fontFamily: fonts.body, fontSize: size, lineHeight: size * 1.45, color: color ?? c.print, textAlign: align }, style]}>
      {children}
    </Text>
  );
}

/** The player's pencil. Only for things the player has written or chosen. */
export function Pencil({ children, color, size = 20, align, style, ...rest }: Props) {
  const { c, fonts } = useTheme();
  return (
    <Text {...rest} style={[{ fontFamily: fonts.pencil, fontSize: size, color: color ?? c.pencil, textAlign: align }, style]}>
      {children}
    </Text>
  );
}
