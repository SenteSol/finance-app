import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Form } from "formik";
import { Button, Link, Stack } from "@mui/material";
import TextFieldWrapper from "../../../components/forms-ui/TextField";

function LoginForm() {
  return (
    <Form id="loginForm" noValidate>
      <Stack spacing={2.5}>
        <TextFieldWrapper id="email" name="email" label="Email" type="email" autoComplete="email" />
        <TextFieldWrapper
          id="password"
          name="password"
          label="Password"
          type="password"
          autoComplete="current-password"
        />
        <Button type="submit" variant="contained" size="large">
          Log in
        </Button>
        <Link component={RouterLink} to="/register" color="secondary">
          Create an account
        </Link>
      </Stack>
    </Form>
  );
}

export default LoginForm;
