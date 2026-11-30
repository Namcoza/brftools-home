// Design tokens. The look is a club scorecard: card stock, light ruled grid,
// printed headings in the club's colour, and the player's marks in pencil.
//
// Rule of thumb: PRINT is the app's voice (labels, headings, the grid).
// PENCIL is the player's (answers, scores, initials). Never mix them up, and
// never use pencil for decoration.

export interface Palette {
  paper: string; // card stock
  paperShade: string; // alternate rows, pressed state
  grid: string; // hairline rules
  gridStrong: string; // section rules, cell borders
  print: string; // printed ink: headings, labels
  printSoft: string; // secondary printed text
  pencil: string; // the player's marks
  pencilSoft: string;
  flag: string; // red ink: penalties, wrong answers, over par
  fairway: string; // green ink: correct, under par
}

export const light: Palette = {
  paper: "#F7F5EE",
  paperShade: "#EEEBE0",
  grid: "#D9DED2",
  gridStrong: "#A9B7A4",
  print: "#1F4535",
  printSoft: "#5B7366",
  pencil: "#3A3A38",
  pencilSoft: "#7D7C77",
  flag: "#A3352C",
  fairway: "#2F6B3F",
};

// Dark mode is a card read under the clubhouse lights, not an inverted page.
export const dark: Palette = {
  paper: "#191C1A",
  paperShade: "#222724",
  grid: "#2D3530",
  gridStrong: "#46534B",
  print: "#CBE0D1",
  printSoft: "#8FA898",
  pencil: "#E7E4DA",
  pencilSoft: "#A3A098",
  flag: "#E08378",
  fairway: "#8CCB9B",
};

export const fonts = {
  /** Printed card: headings, column labels, numbers in the grid. */
  print: "BarlowCondensed_600SemiBold",
  printMedium: "BarlowCondensed_500Medium",
  /** Body copy: explanations and scenarios, which must stay easy to read. */
  body: "Barlow_400Regular",
  bodyMedium: "Barlow_500Medium",
  /** The player's pencil. */
  pencil: "Kalam_400Regular",
  pencilBold: "Kalam_700Bold",
} as const;

/** A 4-pt grid. Row height matches a scorecard row. */
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const ROW = 44; // also the minimum touch target
export const HAIRLINE = 1;
