import { Link as RouterLink } from "react-router-dom";
import { Alert, Divider, Link, Stack, Typography } from "@mui/material";
import EmptyState from "../../components/empty-state";
import Panel from "../../components/panel";
import TintedChip from "../../components/tinted-chip";
import LoanLine from "../loans/loan-display/loan-line";
import { lateLabel } from "../loans/loan-status/loan-status";
import RecordPayment from "../payments/record-payment";
import { reminderText } from "../whatsapp/whatsapp";
import WhatsAppButton from "../whatsapp/whatsapp-button";

function LoanGroup({ title, loans, describe, onPaid }) {
  if (loans.length === 0) return null;
  return (
    <Panel component="section" aria-label={title} sx={{ p: 3 }}>
      <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <Stack spacing={2} divider={<Divider />}>
        {loans.map(loan => (
          <LoanLine key={loan.loanId} loan={loan} detail={describe(loan)}>
            {loan.daysLate > 0 && <TintedChip color="error" label={lateLabel(loan)} />}
            <WhatsAppButton loan={loan} text={reminderText(loan)} size="small" color="inherit">
              Remind
            </WhatsAppButton>
            <RecordPayment loan={loan} onSaved={onPaid} variant="outlined" size="small" />
          </LoanLine>
        ))}
      </Stack>
    </Panel>
  );
}

function MissingPlans({ count }) {
  if (count === 0) return null;
  return (
    <Alert severity="info">
      {count === 1 ? "1 open loan has" : `${count} open loans have`} no repayment plan, so they can’t show up here.{" "}
      <Link component={RouterLink} to="/loans" color="inherit">
        Open a loan’s payments
      </Link>{" "}
      to set one.
    </Alert>
  );
}

const describeDue = ({ amountDue, totalOwed }) => `${amountDue} due, ${totalOwed} owed in total`;
const describeUpcoming = ({ nextDueDate, totalOwed }) => `Due ${nextDueDate}, ${totalOwed} owed in total`;

function TodayList({ today, onPaid }) {
  const { late, dueToday, upcoming, withoutPlan } = today;
  const isQuiet = late.length + dueToday.length === 0;
  return (
    <Stack spacing={3}>
      <MissingPlans count={withoutPlan} />
      {isQuiet && (
        <Panel>
          <EmptyState title="Nothing to collect today">Repayments show up here on the day they are due.</EmptyState>
        </Panel>
      )}
      <LoanGroup title="Late" loans={late} describe={describeDue} onPaid={onPaid} />
      <LoanGroup title="Due today" loans={dueToday} describe={describeDue} onPaid={onPaid} />
      <LoanGroup title="In the next 7 days" loans={upcoming} describe={describeUpcoming} onPaid={onPaid} />
    </Stack>
  );
}

export default TodayList;
