import { Box, Typography } from "@mui/material";
import LinkButton from "../../../components/link-button";
import Panel from "../../../components/panel";
import TableRows from "../../../components/table/table-rows";
import TintedChip from "../../../components/tinted-chip";
import { columns } from "../../../constants/views/repayments";
import { isOpen, lateLabel } from "../../../utils/loans";

const STATUSES = {
  paid: { label: "Paid", color: "secondary" },
  late: { label: "Late", color: "error" },
  upcoming: { label: "Upcoming", color: "info" }
};

const toRow = ({ number, status, ...repayment }) => ({
  ...repayment,
  id: number,
  total: <strong>{repayment.total}</strong>,
  status: <TintedChip {...STATUSES[status]} />
});

const describePlan = loan => {
  if (!loan.repaymentPlan) return "No plan yet, so this loan has no due date.";
  return loan.daysLate > 0 ? `${loan.amountLate} is ${lateLabel(loan)}` : `Due back by ${loan.dueDate}`;
};

function RepaymentPlan({ loan }) {
  const { loanId, repaymentPlan, daysLate, schedule = [] } = loan;
  if (!repaymentPlan && !isOpen(loan)) return null;

  return (
    <Panel sx={{ mb: 3, overflow: "hidden" }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2, p: 2 }}>
        <Box sx={{ mr: "auto" }}>
          <Typography variant="h3" component="h2">
            Repayment plan
          </Typography>
          <Typography color={daysLate > 0 ? "error" : "text.secondary"}>{describePlan(loan)}</Typography>
        </Box>
        {isOpen(loan) && (
          <LinkButton to={`/loans/repayment-plan/${loanId}`} variant="outlined">
            {repaymentPlan ? "Change plan" : "Set repayment plan"}
          </LinkButton>
        )}
      </Box>
      {schedule.length > 0 && (
        <Box sx={{ maxHeight: 420, overflow: "auto" }}>
          <TableRows columns={columns} rows={schedule.map(toRow)} />
        </Box>
      )}
    </Panel>
  );
}

export default RepaymentPlan;
