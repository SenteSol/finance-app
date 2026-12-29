import { Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from "@mui/material";
import EmptyState from "../empty-state";
import Panel from "../panel";
import SearchField from "../search-field";
import TablePlaceholder from "./table-placeholder";
import { PAGE_SIZES } from "../../utils/use-paged-list";

// Phones have no room for columns, so each row becomes a list of labelled values
const stackedStyles = theme => ({
  [theme.breakpoints.down("sm")]: {
    "&, tbody": { display: "block" },
    thead: { display: "none" },
    "tbody tr": { display: "block", padding: "12px 16px", borderBottom: `1px solid ${theme.palette.divider}` },
    "tbody tr:last-of-type": { borderBottom: 0 },
    "tbody td": {
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "16px",
      padding: "6px 0",
      border: 0,
      textAlign: "right",
      whiteSpace: "normal",
      overflowWrap: "anywhere"
    },
    "tbody td::before": {
      content: "attr(data-label)",
      flexShrink: 0,
      color: theme.palette.text.secondary
    }
  }
});

function Rows({ columns, rows }) {
  return (
    <TableContainer>
      <Table sx={stackedStyles}>
        <TableHead>
          <TableRow>
            {columns.map(({ id, label, align }) => (
              <TableCell key={id} align={align}>
                {label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map(row => (
            <TableRow hover key={row.id}>
              {columns.map(({ id, label, align }) => (
                <TableCell key={id} align={align} data-label={label}>
                  <div>{row[id]}</div>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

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
          <Rows columns={columns} rows={items.map(toRow)} />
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
