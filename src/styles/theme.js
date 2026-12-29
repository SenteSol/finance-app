import { alpha, createTheme } from "@mui/material/styles";

export const COLORS = {
  RED: "#ee475b",
  TEAL: "#00aba6",
  CYAN: "#32b8cb",
  YELLOW: "#ffc145",
  CHARCOAL: "#333333",
  // The sidebar stays dark in both modes
  SIDEBAR: "#262626"
};

// Each currency keeps its colour wherever it appears
export const CURRENCY_COLORS = { USD: COLORS.TEAL, UGX: COLORS.YELLOW, EUR: COLORS.CYAN };

// The brand colours are too light for text on white, so light mode darkens them
const PALETTES = {
  light: {
    primary: { main: "#d32f47", contrastText: "#fff" },
    secondary: { main: "#007f7b", contrastText: "#fff" },
    info: { main: "#0f7d8e" },
    warning: { main: "#8a5a00" },
    background: { default: "#f7f7f7", paper: "#ffffff" },
    text: { primary: "#262626", secondary: "#666666" },
    divider: "#e6e6e6"
  },
  dark: {
    primary: { main: "#f4677a", contrastText: "#262626" },
    secondary: { main: "#35c9c4", contrastText: "#262626" },
    info: { main: "#5cccdc" },
    warning: { main: COLORS.YELLOW },
    background: { default: "#2b2b2b", paper: COLORS.CHARCOAL },
    text: { primary: "#f5f5f5", secondary: "#b8b8b8" },
    divider: "#474747"
  }
};

export const createAppTheme = mode => {
  const colors = PALETTES[mode];
  const isDark = mode === "dark";
  return createTheme({
    palette: { mode, ...colors },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: "Rubik, sans-serif",
      h1: { fontSize: "3.5rem", lineHeight: 1.05, fontWeight: 700, letterSpacing: "-0.02em" },
      h2: { fontSize: "1.75rem", lineHeight: 1.2, fontWeight: 700, letterSpacing: "-0.01em" },
      h3: { fontSize: "1.125rem", lineHeight: 1.3, fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 }
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: { body: { fontVariantNumeric: "tabular-nums" } }
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: "none" } }
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { borderRadius: 999, padding: "9px 22px" } }
      },
      MuiTableCell: {
        styleOverrides: {
          root: { borderColor: colors.divider, whiteSpace: "nowrap" },
          head: { color: colors.text.secondary, backgroundColor: colors.background.paper, fontWeight: 500 }
        }
      },
      MuiTableRow: {
        styleOverrides: {
          root: { "&.MuiTableRow-hover:hover": { backgroundColor: alpha(COLORS.TEAL, isDark ? 0.12 : 0.05) } }
        }
      }
    }
  });
};
