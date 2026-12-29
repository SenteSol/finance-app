import React from "react";
import { TextField } from "@mui/material";
import { useField } from "formik";

function TextFieldWrapper({ name, helperText, ...props }) {
  const [field, { touched, error }] = useField(name);
  const hasError = Boolean(touched && error);
  return <TextField {...field} {...props} fullWidth error={hasError} helperText={hasError ? error : helperText} />;
}

export default TextFieldWrapper;
