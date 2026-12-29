import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Typography } from "@mui/material";
import ContentUI from "../../../components/content-ui";
import EmptyState from "../../../components/empty-state";
import InterestPill from "../../../components/interest-pill";
import LinkButton from "../../../components/link-button";
import TableList from "../../../components/table";
import { getLoans } from "../../../redux/actions/loans/actions/loan.actions";
import { columns } from "../../../constants/views/loans";
import { principalOf } from "../../../utils/loans";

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

const toRow = loan => ({
  id: loan.loanId,
  searchText: [loan.client, loan.comment, loan.amount, loan.dateDisbursed].join(" "),
  client: withDetail(<strong>{loan.client}</strong>, loan.comment),
  amount: withDetail(loan.amount, loan.dateDisbursed),
  principal: principalOf(loan),
  interestAmount: withDetail(
    loan.interestAmount,
    `${loan.rate} for ${loan.months} ${loan.months === 1 ? "month" : "months"}`
  ),
  totalOwed: <strong>{loan.totalOwed}</strong>,
  nextInterest: <InterestPill loan={loan} />,
  actions: (
    <LinkButton to={`/payments/${loan.loanId}`} variant="text" size="small">
      Payments
    </LinkButton>
  )
});

function GetLoansView() {
  const dispatch = useDispatch();
  const { loans, error, loading } = useSelector(state => state.loans);

  useEffect(() => {
    dispatch(getLoans());
  }, []);

  return (
    <ContentUI
      title="Loans"
      error={error}
      loading={loading}
      action={<LinkButton to="/loans/add-loan">Add loan</LinkButton>}
    >
      <TableList
        columns={columns}
        rows={loans.map(toRow)}
        loading={loading}
        searchLabel="Search loans"
        empty={<EmptyState title="No loans yet">Add a client first, then record what you lent them.</EmptyState>}
      />
    </ContentUI>
  );
}

export default GetLoansView;
