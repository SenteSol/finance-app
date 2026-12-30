import { useDispatch } from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";
import AuthLayout from "../../../layouts/auth-layout";
import LoginForm from "../../../features/auth/login-form";
import { loginUser } from "../../../features/auth/redux/auth.actions";
import { EMAIL_REQUIRED, INVALID_EMAIL_ADDRESS, PASSWORD_REQUIRED } from "../../../features/auth/constants";

const initialValues = { email: "", password: "" };

const validationSchema = Yup.object({
  email: Yup.string().email(INVALID_EMAIL_ADDRESS).required(EMAIL_REQUIRED),
  password: Yup.string().required(PASSWORD_REQUIRED)
});

function LoginView() {
  const dispatch = useDispatch();
  return (
    <AuthLayout title="Log in" message="Pick up where you left off.">
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={values => dispatch(loginUser(values))}
      >
        <LoginForm />
      </Formik>
    </AuthLayout>
  );
}

export default LoginView;
