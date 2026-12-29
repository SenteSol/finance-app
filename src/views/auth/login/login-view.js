import React from "react";
import { useDispatch } from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";
import AuthLayout from "../auth-layout";
import LoginForm from "./login-form";
import { loginUser } from "../../../redux/actions/auth/actions/auth.actions";
import { EMAIL_REQUIRED, INVALID_EMAIL_ADDRESS, PASSWORD_REQUIRED } from "../../../constants/views/auth";

const initialValues = { email: "", password: "" };

const validationSchema = Yup.object({
  email: Yup.string().email(INVALID_EMAIL_ADDRESS).required(EMAIL_REQUIRED),
  password: Yup.string().required(PASSWORD_REQUIRED)
});

const LoginView = () => {
  const dispatch = useDispatch();
  return (
    <AuthLayout title="Welcome back" message="Please enter your email address and password to access your dashboard.">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={values => dispatch(loginUser(values))}
      >
        <LoginForm />
      </Formik>
    </AuthLayout>
  );
};

export default LoginView;
