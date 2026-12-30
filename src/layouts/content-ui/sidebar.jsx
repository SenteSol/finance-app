import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Box, List, ListItemButton, ListItemIcon, ListItemText, Typography } from "@mui/material";
import TodayIcon from "@mui/icons-material/TodayOutlined";
import DashboardIcon from "@mui/icons-material/BarChart";
import ClientsIcon from "@mui/icons-material/PeopleOutline";
import LoansIcon from "@mui/icons-material/ReceiptLongOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import Logo from "../../components/logo";
import FeedbackButton from "../../features/feedback/feedback-button";
import ColorModeButton from "../../theme/color-mode/color-mode-button";
import { username } from "./utils";
import { logoutUser } from "../../features/auth/redux/auth.actions";
import { COLORS } from "../../theme/theme";

const PAGES = [
  { label: "Today", paths: ["/today"], icon: <TodayIcon /> },
  { label: "Dashboard", paths: ["/dashboard"], icon: <DashboardIcon /> },
  { label: "Clients", paths: ["/clients"], icon: <ClientsIcon /> },
  { label: "Loans", paths: ["/loans", "/payments"], icon: <LoansIcon /> }
];

const itemStyles = {
  borderRadius: 2,
  mb: 0.5,
  color: "#cfcfcf",
  "& .MuiListItemIcon-root": { color: "inherit", minWidth: 40 },
  "&:hover": { bgcolor: "rgba(255, 255, 255, 0.08)" },
  "&.active": { bgcolor: COLORS.CHARCOAL, color: "#fff" },
  "&.active .MuiListItemIcon-root": { color: COLORS.RED },
  "&.Mui-focusVisible": { outline: `2px solid ${COLORS.YELLOW}` }
};

function Sidebar({ onNavigate }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isCurrent = paths => paths.some(path => pathname.startsWith(path));
  const dispatch = useDispatch();
  const authState = useSelector(state => state?.authentication);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/");
  };

  return (
    <Box
      sx={{ height: "100%", display: "flex", flexDirection: "column", p: 2, bgcolor: COLORS.SIDEBAR, color: "#cfcfcf" }}
    >
      <Box sx={{ px: 2, pt: 1.5, pb: 4 }}>
        <Logo />
      </Box>
      <List component="nav" aria-label="Main" disablePadding>
        {PAGES.map(({ label, paths, icon }) => (
          <ListItemButton
            key={label}
            component={Link}
            to={paths[0]}
            className={isCurrent(paths) ? "active" : undefined}
            aria-current={isCurrent(paths) ? "page" : undefined}
            onClick={onNavigate}
            sx={itemStyles}
          >
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ mt: "auto" }}>
        <FeedbackButton sx={itemStyles} />
        <ListItemButton onClick={handleLogout} sx={itemStyles}>
          <ListItemIcon>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText primary="Log out" />
        </ListItemButton>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", pl: 2, pt: 1 }}>
          <Typography noWrap sx={{ color: "#fff", fontWeight: 500 }}>
            {username(authState)}
          </Typography>
          <ColorModeButton />
        </Box>
      </Box>
    </Box>
  );
}

export default Sidebar;
