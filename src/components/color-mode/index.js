import React, { createContext, useContext, useMemo, useState } from "react";
import { CssBaseline, ThemeProvider, useMediaQuery } from "@mui/material";
import { createAppTheme } from "../../styles/theme";

const STORAGE_KEY = "colorMode";
const MODES = ["light", "dark"];

const ColorModeContext = createContext({ mode: "light", toggleMode: () => {} });

export const useColorMode = () => useContext(ColorModeContext);

// Follows the system setting until the user picks a mode
export function ColorModeProvider({ children }) {
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)", { noSsr: true });
  const [chosenMode, setChosenMode] = useState(() => localStorage.getItem(STORAGE_KEY));
  const systemMode = prefersDark ? "dark" : "light";
  const mode = MODES.includes(chosenMode) ? chosenMode : systemMode;

  const theme = useMemo(() => createAppTheme(mode), [mode]);
  const value = useMemo(
    () => ({
      mode,
      toggleMode: () => {
        const nextMode = mode === "dark" ? "light" : "dark";
        localStorage.setItem(STORAGE_KEY, nextMode);
        setChosenMode(nextMode);
      }
    }),
    [mode]
  );

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline enableColorScheme />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
