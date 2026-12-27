import { createTheme } from "../lib/tokens.js";

export const editorialTheme = createTheme({
  colors: {
    light: { primary: "#6d28d9", background: "#ffffff", surface: "#f5f3ff", surfaceMuted: "#ede9fe", text: "#18181b", textMuted: "#575363", border: "#a8a0b8", accent: "#176b66", wood: "#704930" },
    dark: { primary: "#c4b5fd", background: "#18181b", surface: "#25232e", surfaceMuted: "#302b3d", text: "#fafafa", textMuted: "#c2bdcd", border: "#756b89", accent: "#8fddd2", wood: "#d9b496" },
  },
  fonts: { heading: "Georgia, serif", body: "Arial, sans-serif", mono: "Consolas, monospace" },
  spacing: { 4: "20px", 6: "28px", 8: "36px" },
  radius: { sm: "6px", md: "10px", lg: "12px" },
  components: {
    Button: { defaultProps: { size: "lg", variant: "outline", radius: "pill" }, styles: { root: { fontWeight: 700 } } },
    TextInput: { defaultProps: { size: "md", radius: "lg" } },
  },
});
