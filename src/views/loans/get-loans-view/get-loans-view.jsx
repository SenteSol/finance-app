import { Typography } from "@mui/material";
import ContentUI from "../../../components/content-ui";
import DueDate from "../../../components/due-date";
import EmptyState from "../../../components/empty-state";
import InterestPill from "../../../components/interest-pill";
import LinkButton from "../../../components/link-button";
import TableList from "../../../components/table";
import { columns, filters } from "../../../constants/views/loans";
import { principalOf } from "../../../utils/loans";
import { usePagedList } from "../../../utils/use-paged-list";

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

function GetLoansView() {
  const list = usePagedList("finance/manager/email");

  return (
    <ContentUI
      title="Loans"
      error={list.error}
      loading={list.loading}
      action={<LinkButton to="/loans/add-loan">Add loan</LinkButton>}
    >
      <TableList
        columns={columns}
        list={list}
        toRow={toRow}
        searchLabel="Search loans"
        filters={filters}
        alwaysPaged
        empty={<EmptyState title="No loans yet">Add a client first, then record what you lent them.</EmptyState>}
      />
    </ContentUI>
  );
}

export default GetLoansView;
