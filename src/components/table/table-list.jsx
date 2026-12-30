import { Box, TablePagination } from "@mui/material";
import EmptyState from "../empty-state";
import Panel from "../panel";
import SearchField from "./search-field";
import TableFilters from "./table-filters";
import TablePlaceholder from "./table-placeholder";
import TableRows from "./table-rows";
import { PAGE_SIZES } from "../../lib/api/use-paged-list";

const hasFilter = filters => Object.values(filters).some(Boolean);

function NoRows({ search, isFiltered, loading, empty }) {
  if (search) {
    return (
      <Panel>
        <EmptyState title={`Nothing matches “${search}”`}>Check the spelling, or try fewer words.</EmptyState>
      </Panel>
    );
  }
  if (isFiltered) {
    return (
      <Panel>
        <EmptyState title="Nothing matches these filters">Choose “All” to see everything again.</EmptyState>
      </Panel>
    );
  }
  return loading ? <TablePlaceholder /> : <Panel>{empty}</Panel>;
}

// Shows a list from `usePagedList`, with a search field if it has a `searchLabel`
// and a dropdown for each of its `filters`.
// Lists that fit on one page only show page controls when `alwaysPaged`.
function TableList({ columns, list, toRow, empty, searchLabel, filters = [], alwaysPaged }) {
  const { items, total, page, limit, search, searchText, loading } = list;
  const hasRows = items.length > 0;
  const isFiltered = hasFilter(list.filters);
  const isNarrowed = isFiltered || hasFilter(list.chosenFilters) || search || searchText;
  const hasControls = (searchLabel || filters.length > 0) && (hasRows || isNarrowed);

  return (
    <>
      {hasControls && (
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mb: 2 }}>
          {searchLabel && <SearchField label={searchLabel} value={searchText} onChange={list.setSearchText} />}
          <TableFilters filters={filters} chosen={list.chosenFilters} onChange={list.setFilter} />
        </Box>
      )}
      {!hasRows && <NoRows search={search} isFiltered={isFiltered} loading={loading} empty={empty} />}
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
