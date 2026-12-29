import React from "react";
import { Chip } from "@mui/material";
import { daysToInterest, isOpen } from "../utils/loans";

const SOON_DAYS = 7;

const dueLabel = days => {
  if (days === 0) return "Today";
  return days === 1 ? "In 1 day" : `In ${days} days`;
};

function InterestPill({ loan }) {
  if (!isOpen(loan)) return <Chip size="small" label="Cleared" color="secondary" variant="outlined" />;
  const days = daysToInterest(loan);
  const color = days <= SOON_DAYS ? "warning" : "info";
  return (
    <Chip
      size="small"
      label={dueLabel(days)}
      sx={theme => ({
        fontWeight: 500,
        color: theme.palette[color].main,
        bgcolor: `${theme.palette[color].main}1f`
      })}
    />
  );
}

export default InterestPill;
