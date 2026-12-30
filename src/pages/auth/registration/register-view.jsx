import { useDispatch } from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";
import AuthLayout from "../../../layouts/auth-layout";
import RegisterForm from "../../../features/auth/register-form";
import { registerUser } from "../../../features/auth/redux/auth.actions";
import {
  CONFIRM_PASSWORD_REQUIRED,
  EMAIL_REQUIRED,
  FIRST_NAME_REQUIRED,
  INVALID_EMAIL_ADDRESS,
  LAST_NAME_REQUIRED,
  PASSWORD_REQUIRED,
  PASSWORDS_MUST_MATCH
} from "../../../features/auth/constants";

const initialValues = { firstName: "", lastName: "", email: "", password: "", confirmPassword: "" };

const validationSchema = Yup.object({
  firstName: Yup.string().required(FIRST_NAME_REQUIRED),
  lastName: Yup.string().required(LAST_NAME_REQUIRED),
  email: Yup.string().email(INVALID_EMAIL_ADDRESS).required(EMAIL_REQUIRED),
  password: Yup.string().required(PASSWORD_REQUIRED),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], PASSWORDS_MUST_MATCH)
    .required(CONFIRM_PASSWORD_REQUIRED)
});

function RegisterView() {
  const dispatch = useDispatch();
  return (
    <AuthLayout title="Create an account" message="Start with your name and email.">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={values => dispatch(registerUser(values))}
      >
        <RegisterForm />
      </Formik>
    </AuthLayout>
  );
}

export default RegisterView;
