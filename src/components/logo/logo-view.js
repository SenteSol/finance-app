import React from "react";
import { Box } from "@mui/material";
import { COLORS } from "../../styles/theme";

function Logo({ size = "1.375rem" }) {
  return (
    <Box component="span" sx={{ fontSize: size, fontWeight: 700, color: COLORS.RED, whiteSpace: "nowrap" }}>
      $ente
      <Box
        component="span"
        sx={{ bgcolor: COLORS.RED, color: "#fff", px: "0.4em", py: "0.08em", ml: "0.2em", borderRadius: "0.2em" }}
      >
        sol
      </Box>
    </Box>
  );
}

export default Logo;
