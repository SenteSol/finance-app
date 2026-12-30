import ContentUI from "../../../layouts/content-ui";
import EmptyState from "../../../components/empty-state";
import LinkButton from "../../../components/link-button";
import { toLoanRow } from "../../../features/loans/loan-display/loan-row";
import TableList from "../../../components/table";
import { columns, filters } from "../../../features/loans/constants";
import { usePagedList } from "../../../lib/api/use-paged-list";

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
        toRow={loan => toLoanRow(loan, list.reload)}
        searchLabel="Search loans"
        filters={filters}
        alwaysPaged
        empty={<EmptyState title="No loans yet">Add a client first, then record what you lent them.</EmptyState>}
      />
    </ContentUI>
  );
}

export default GetLoansView;
