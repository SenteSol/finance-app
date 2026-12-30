import TintedChip from "../../../components/tinted-chip";
import { lateLabel } from "../loan-status/loan-status";

// When a loan should be paid back, or how late it is
function DueDate({ loan }) {
  if (loan.daysLate > 0) return <TintedChip color="error" label={lateLabel(loan)} />;
  return loan.dueDate ?? "Not set";
}

export default DueDate;
