import React from "react";
import { Link as RouterLink } from "react-router-dom";
import { Form } from "formik";
import { Button, Link, Stack } from "@mui/material";
import TextFieldWrapper from "../../../components/forms-ui/TextField";

function RegisterForm() {
  return (
    <Form noValidate>
      <Stack spacing={2.5}>
        <Stack direction="row" spacing={2}>
          <TextFieldWrapper id="firstName" name="firstName" label="First name" autoComplete="given-name" />
          <TextFieldWrapper id="lastName" name="lastName" label="Last name" autoComplete="family-name" />
        </Stack>
        <TextFieldWrapper id="email" name="email" label="Email" type="email" autoComplete="email" />
        <TextFieldWrapper id="password" name="password" label="Password" type="password" autoComplete="new-password" />
        <TextFieldWrapper
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm password"
          type="password"
          autoComplete="new-password"
        />
        <Button type="submit" variant="contained" size="large">
          Create account
        </Button>
        <Link component={RouterLink} to="/" color="secondary">
          Log in to an existing account
        </Link>
      </Stack>
    </Form>
  );
}

export default RegisterForm;
