import { jwtDecode } from "jwt-decode";
import {
  loginUserAction,
  registerUserAction,
  loginFailed,
  registerFailed,
  logoutUserAction,
  setLoanDefaultsAction
} from "./auth.types";
import { instance } from "../../../lib/api/client";
import { loanActionFailed } from "../../loans/redux/loan.types";
import { request } from "../../../lib/api/request";

const saveToken = token => localStorage.setItem("jwtToken", token);

export const loginUser = loginData =>
  request(
    () => instance.post("auth/login", loginData),
    ({ token }) => {
      saveToken(token);
      return loginUserAction(jwtDecode(token));
    },
    loginFailed
  );

export const registerUser = registrationData =>
  request(
    () => instance.post("auth", registrationData),
    data => {
      saveToken(data.token);
      return registerUserAction(data);
    },
    registerFailed
  );

export const logoutUser = () => dispatch => {
  localStorage.removeItem("jwtToken");
  dispatch(logoutUserAction());
};

const toLoanDefaults = ({ loanDefaults = {} }) => setLoanDefaultsAction(loanDefaults);

// Loans can be added without them, so a failure only means starting empty
export const getLoanDefaults = () =>
  request(
    () => instance.get("auth"),
    ([user]) => toLoanDefaults(user),
    () => setLoanDefaultsAction({})
  );

export const saveLoanDefaults = loanDefaults =>
  request(() => instance.put("auth/loan-defaults", loanDefaults), toLoanDefaults, loanActionFailed);
