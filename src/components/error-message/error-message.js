import React from "react";
import { Alert } from "@mui/material";

// Validation errors carry the detail in `validation`; others use `message`,
// or a single key such as `error` or `email`
const getMessage = error => error?.validation?.body?.message ?? error?.message ?? Object.values(error ?? {})[0];

const ErrorMessage = ({ error }) => {
  const message = typeof error === "string" ? error : getMessage(error);
  if (!message || typeof message !== "string") return null;
  return (
    <Alert severity="error" sx={{ width: "100%", boxSizing: "border-box", marginBottom: "16px" }}>
      {message}
    </Alert>
  );
};

export default ErrorMessage;
