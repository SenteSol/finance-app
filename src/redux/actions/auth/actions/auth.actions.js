import { jwtDecode } from "jwt-decode";
import { loginUserAction, registerUserAction, loginFailed, registerFailed, logoutUserAction } from "./auth.types";
import { instance } from "../../../../config/client";
import { request } from "../../request";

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
