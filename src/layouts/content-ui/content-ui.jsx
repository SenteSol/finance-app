import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, Drawer, IconButton, LinearProgress, Typography, useMediaQuery } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Logo from "../../components/logo";
import ErrorMessage from "../../components/error-message";
import Sidebar from "./sidebar";
import { clearErrorsAction } from "../../redux/error.actions";
import { COLORS } from "../../theme/theme";

const SIDEBAR_WIDTH = 232;

function ContentUI({ title, subtitle, action, error, loading, children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isSmall = useMediaQuery(theme => theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authState = useSelector(state => state?.authentication);

  useEffect(() => {
    if (!authState?.isAuthenticated) {
      navigate("/");
    }
  }, [authState]);

  // Errors belong to the page they happened on
  useEffect(() => {
    dispatch(clearErrorsAction());
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <Box id="content-ui" sx={{ display: { md: "flex" }, minHeight: "100vh" }}>
      {isSmall && (
        <Box
          component="header"
          sx={{ display: "flex", alignItems: "center", gap: 1, px: 1, py: 1, bgcolor: COLORS.SIDEBAR, color: "#fff" }}
        >
          <IconButton color="inherit" aria-label="Open menu" onClick={() => setMenuOpen(true)}>
            <MenuIcon />
          </IconButton>
          <Logo size="1.125rem" />
        </Box>
      )}
      <Drawer
        variant={isSmall ? "temporary" : "permanent"}
        open={!isSmall || menuOpen}
        onClose={closeMenu}
        sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: 0 }}
        PaperProps={{ sx: { width: SIDEBAR_WIDTH, border: 0 } }}
      >
        <Sidebar onNavigate={closeMenu} />
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, position: "relative", p: { xs: 2, sm: 3, lg: 5 } }}>
        {loading && <LinearProgress aria-label="Loading" sx={{ position: "absolute", top: 0, left: 0, right: 0 }} />}
        <Box sx={{ maxWidth: 1320, mx: "auto" }}>
          <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2, mb: 3, minHeight: 44 }}>
            <Box sx={{ mr: "auto" }}>
              <Typography variant="h2" component="h1">
                {title}
              </Typography>
              {subtitle && <Typography color="text.secondary">{subtitle}</Typography>}
            </Box>
            {action}
          </Box>
          <ErrorMessage error={error} />
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default ContentUI;
