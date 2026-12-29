import React from "react";
import { Box, keyframes } from "@mui/material";
import { COLORS } from "../../styles/theme";

const BARS = 26;
const LAYERS = [
  { color: COLORS.YELLOW, share: 22 },
  { color: COLORS.CYAN, share: 33 },
  { color: COLORS.TEAL, share: 45 }
];

const rise = keyframes`from { transform: scaleY(0); }`;

// Balances compounding, drawn like the chart on the dashboard
function RisingBars() {
  return (
    <Box
      aria-hidden
      sx={{
        position: "absolute",
        inset: "auto 0 0",
        height: { xs: "22vh", md: "46vh" },
        display: "flex",
        alignItems: "flex-end",
        gap: { xs: "4px", md: "8px" },
        px: { xs: 1, md: 3 }
      }}
    >
      {Array.from({ length: BARS }, (_, i) => (
        <Box
          key={i}
          sx={{
            flex: 1,
            height: `${8 + 92 * (1.09 ** i / 1.09 ** (BARS - 1))}%`,
            display: "flex",
            flexDirection: "column",
            borderRadius: "5px 5px 0 0",
            overflow: "hidden",
            transformOrigin: "bottom",
            animation: `${rise} 700ms cubic-bezier(0.2, 0.8, 0.2, 1) ${i * 22}ms backwards`,
            "@media (prefers-reduced-motion: reduce)": { animation: "none" }
          }}
        >
          {LAYERS.map(({ color, share }) => (
            <Box key={color} sx={{ height: `${share}%`, bgcolor: color }} />
          ))}
        </Box>
      ))}
    </Box>
  );
}

export default RisingBars;
