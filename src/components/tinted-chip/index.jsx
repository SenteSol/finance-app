import { Chip } from "@mui/material";

// A chip in a light tint of one of the theme's colours
function TintedChip({ color, label }) {
  return (
    <Chip
      size="small"
      label={label}
      sx={theme => ({
        fontWeight: 500,
        color: theme.palette[color].main,
        bgcolor: `${theme.palette[color].main}1f`
      })}
    />
  );
}

export default TintedChip;
