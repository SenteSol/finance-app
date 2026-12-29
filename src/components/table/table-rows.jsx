import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";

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

function TableRows({ columns, rows }) {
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

export default TableRows;
