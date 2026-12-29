import { useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from "@mui/material";
import EmptyState from "../empty-state";
import Panel from "../panel";
import SearchField from "../search-field";
import TablePlaceholder from "./table-placeholder";
import { matchesSearch } from "../../utils/search";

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

const PAGE_SIZES = [10, 25, 100];

// With a `searchLabel`, rows can be searched by their `searchText`
function TableList({ columns, rows, empty, loading, searchLabel }) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZES[0]);
  const matches = query.trim() ? rows.filter(({ searchText }) => matchesSearch(searchText, query)) : rows;
  // Rows can disappear, for example after a delete, so stay on a real page
  const currentPage = Math.min(page, Math.max(0, Math.ceil(matches.length / rowsPerPage) - 1));

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  const handleSearch = value => {
    setQuery(value);
    setPage(0);
  };

  if (rows.length === 0) return loading ? <TablePlaceholder /> : <Panel>{empty}</Panel>;

  return (
    <>
      {searchLabel && <SearchField label={searchLabel} value={query} onChange={handleSearch} />}
      {matches.length === 0 ? (
        <Panel>
          <EmptyState title={`Nothing matches “${query.trim()}”`}>Check the spelling, or try fewer words.</EmptyState>
        </Panel>
      ) : (
        <Panel sx={{ overflow: "hidden" }}>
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
                {matches.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage).map(row => (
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
          {matches.length > PAGE_SIZES[0] && (
            <TablePagination
              rowsPerPageOptions={PAGE_SIZES}
              component="div"
              count={matches.length}
              rowsPerPage={rowsPerPage}
              page={currentPage}
              onPageChange={(event, newPage) => setPage(newPage)}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          )}
        </Panel>
      )}
    </>
  );
}

export default TableList;
