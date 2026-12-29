import React, { useEffect } from "react";
import { useHistory } from "react-router-dom";
import { useSelector } from "react-redux";
import { Box, Typography } from "@mui/material";
import { alpha } from "@mui/material/styles";
import Logo from "../../components/logo";
import ColorModeButton from "../../components/color-mode/color-mode-button";
import ErrorMessage from "../../components/error-message";
import Panel from "../../components/panel";
import RisingBars from "./rising-bars";
import { COLORS } from "../../styles/theme";

const glow = ({ palette }) => {
  const strength = palette.mode === "dark" ? 0.22 : 0.3;
  return [
    `radial-gradient(ellipse 45% 70% at 0% 75%, ${alpha(COLORS.RED, strength)}, transparent)`,
    `radial-gradient(ellipse 45% 70% at 100% 60%, ${alpha(COLORS.YELLOW, strength)}, transparent)`
  ].join(", ");
};

function AuthLayout({ title, message, children }) {
  const history = useHistory();
  const authState = useSelector(state => state?.authentication);

  useEffect(() => {
    if (authState?.isAuthenticated) {
      history.push("/dashboard");
    }
  }, [authState]);

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        bgcolor: "background.paper",
        backgroundImage: glow
      }}
    >
      <RisingBars />
      <Box
        component="header"
        sx={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", p: 3 }}
      >
        <Logo />
        <ColorModeButton />
      </Box>
      <Box
        component="main"
        sx={{
          position: "relative",
          flexGrow: 1,
          width: "100%",
          maxWidth: 1160,
          mx: "auto",
          px: 3,
          pt: { xs: 2, md: 8 },
          pb: { xs: "26vh", md: 6 },
          display: "grid",
          gap: { xs: 4, md: 8 },
          alignItems: "start",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) 420px" }
        }}
      >
        <Box>
          <Typography variant="h1" component="p" sx={{ fontSize: { xs: "2.25rem", md: "3.75rem" }, maxWidth: "11ch" }}>
            Know what every loan is worth today
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2.5, fontSize: "1.125rem", maxWidth: "36ch" }}>
            Track who you lent to, what they have paid back and the interest still to come.
          </Typography>
        </Box>
        <Panel sx={{ p: { xs: 3, sm: 4 } }}>
          <Typography variant="h2" component="h1">
            {title}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>
            {message}
          </Typography>
          <ErrorMessage error={authState?.error} />
          {children}
        </Panel>
      </Box>
    </Box>
  );
}

export default AuthLayout;
