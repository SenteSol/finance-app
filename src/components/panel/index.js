import { Paper } from "@mui/material";
import { styled } from "@mui/material/styles";

// Dark surfaces are told apart by a border, light ones by a shadow
const Panel = styled(Paper)(({ theme }) => ({
  borderRadius: 14,
  border: `1px solid ${theme.palette.mode === "dark" ? theme.palette.divider : "transparent"}`,
  boxShadow: theme.palette.mode === "dark" ? "none" : "0 10px 30px rgba(38, 38, 38, 0.07)"
}));

export default Panel;
