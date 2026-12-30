import { Chip } from "@mui/material";
import TintedChip from "../../../components/tinted-chip";
import { daysToInterest, isOpen } from "../loan-status/loan-status";

const SOON_DAYS = 7;

const dueLabel = days => {
  if (days === 0) return "Today";
  return days === 1 ? "In 1 day" : `In ${days} days`;
};

function InterestPill({ loan }) {
  if (loan.dateWrittenOff) return <Chip size="small" label="Written off" variant="outlined" />;
  if (!isOpen(loan)) return <Chip size="small" label="Cleared" color="secondary" variant="outlined" />;
  const days = daysToInterest(loan);
  return <TintedChip color={days <= SOON_DAYS ? "warning" : "info"} label={dueLabel(days)} />;
}

export default InterestPill;
