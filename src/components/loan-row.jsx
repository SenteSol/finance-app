import { Typography } from "@mui/material";
import DueDate from "./due-date";
import InterestPill from "./interest-pill";
import LinkButton from "./link-button";
import { principalOf } from "../utils/loans";

const withDetail = (value, detail) => (
  <>
    {value}
    {detail && (
      <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 220 }}>
        {detail}
      </Typography>
    )}
  </>
);

// A loan as a row of the columns in constants/views/loans
export const toLoanRow = loan => ({
  id: loan.loanId,
  client: withDetail(<strong>{loan.client}</strong>, loan.comment),
  amount: withDetail(loan.amount, loan.dateDisbursed),
  principal: principalOf(loan),
  interestAmount: withDetail(
    loan.interestAmount,
    `${loan.rate} for ${loan.months} ${loan.months === 1 ? "month" : "months"}`
  ),
  totalOwed: <strong>{loan.totalOwed}</strong>,
  nextInterest: <InterestPill loan={loan} />,
  dueDate: <DueDate loan={loan} />,
  actions: (
    <LinkButton to={`/payments/${loan.loanId}`} variant="text" size="small">
      Payments
    </LinkButton>
  )
});
