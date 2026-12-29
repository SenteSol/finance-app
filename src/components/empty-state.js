import React from "react";
import { Box, Typography } from "@mui/material";

function EmptyState({ title, children }) {
  return (
    <Box sx={{ py: 8, px: 3, textAlign: "center" }}>
      <Typography variant="h3" component="p" sx={{ mb: 1 }}>
        {title}
      </Typography>
      <Typography color="text.secondary">{children}</Typography>
    </Box>
  );
}

export default EmptyState;
