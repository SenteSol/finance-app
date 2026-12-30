import { Link as RouterLink } from "react-router-dom";
import { Box, Link, Typography } from "@mui/material";

// A loan on one line: its client, a detail, and whatever goes beside them
function LoanLine({ loan, detail, children }) {
  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 2 }}>
      <Box sx={{ mr: "auto", minWidth: 0 }}>
        <Link
          component={RouterLink}
          to={`/payments/${loan.loanId}`}
          color="inherit"
          underline="hover"
          sx={{ fontWeight: 600 }}
        >
          {loan.client}
        </Link>
        <Typography variant="body2" color="text.secondary">
          {detail}
        </Typography>
      </Box>
      {children}
    </Box>
  );
}

export default LoanLine;
