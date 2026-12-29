import { TablePagination } from "@mui/material";
import EmptyState from "../empty-state";
import Panel from "../panel";
import SearchField from "../search-field";
import TablePlaceholder from "./table-placeholder";
import TableRows from "./table-rows";
import { PAGE_SIZES } from "../../utils/use-paged-list";

function NoRows({ search, loading, empty }) {
  if (search) {
    return (
      <Panel>
        <EmptyState title={`Nothing matches “${search}”`}>Check the spelling, or try fewer words.</EmptyState>
      </Panel>
    );
  }
  return loading ? <TablePlaceholder /> : <Panel>{empty}</Panel>;
}

// Shows a list from `usePagedList`, with a search field if it has a `searchLabel`.
// Lists that fit on one page only show page controls when `alwaysPaged`.
function TableList({ columns, list, toRow, empty, searchLabel, alwaysPaged }) {
  const { items, total, page, limit, search, searchText, loading } = list;
  const hasRows = items.length > 0;
  const canSearch = searchLabel && (hasRows || search || searchText);

  return (
    <>
      {canSearch && <SearchField label={searchLabel} value={searchText} onChange={list.setSearchText} />}
      {!hasRows && <NoRows search={search} loading={loading} empty={empty} />}
      {hasRows && (
        <Panel sx={{ overflow: "hidden" }}>
          <TableRows columns={columns} rows={items.map(toRow)} />
          {(alwaysPaged || total > PAGE_SIZES[0]) && (
            <TablePagination
              rowsPerPageOptions={PAGE_SIZES}
              component="div"
              count={total}
              rowsPerPage={limit}
              page={Math.min(page, Math.ceil(total / limit) - 1)}
              onPageChange={(event, newPage) => list.setPage(newPage)}
              onRowsPerPageChange={event => list.setLimit(Number(event.target.value))}
            />
          )}
        </Panel>
      )}
    </>
  );
}

export default TableList;
