import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@mui/material";

function LinkButton({ to, children, ...props }) {
  return (
    <Button component={Link} to={to} variant="contained" {...props}>
      {children}
    </Button>
  );
}

export default LinkButton;
