import React, { useState } from "react";
import { Table, TableBody, TableCell, TableContainer, TableHead, TablePagination, TableRow } from "@mui/material";
import Panel from "../panel";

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

function TableList({ columns, rows, empty, loading }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(PAGE_SIZES[0]);
  // Rows can disappear, for example after a delete, so stay on a real page
  const currentPage = Math.min(page, Math.max(0, Math.ceil(rows.length / rowsPerPage) - 1));

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  if (rows.length === 0) return loading ? null : <Panel>{empty}</Panel>;

  return (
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
            {rows.slice(currentPage * rowsPerPage, (currentPage + 1) * rowsPerPage).map(row => (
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
      {rows.length > PAGE_SIZES[0] && (
        <TablePagination
          rowsPerPageOptions={PAGE_SIZES}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={currentPage}
          onPageChange={(event, newPage) => setPage(newPage)}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </Panel>
  );
}

export default TableList;
