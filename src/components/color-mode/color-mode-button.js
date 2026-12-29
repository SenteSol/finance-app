import React from "react";
import { IconButton, Tooltip } from "@mui/material";
import { DarkModeOutlined as DarkModeIcon, LightModeOutlined as LightModeIcon } from "@mui/icons-material";
import { useColorMode } from ".";

function ColorModeButton() {
  const { mode, toggleMode } = useColorMode();
  const label = `Switch to ${mode === "dark" ? "light" : "dark"} mode`;
  return (
    <Tooltip title={label}>
      <IconButton color="inherit" onClick={toggleMode} aria-label={label}>
        {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
}

export default ColorModeButton;
