import axios from "axios";
import store from "../redux/combineStore";
import { logoutUserAction } from "../redux/actions/auth/actions/auth.types";

export const instance = axios.create({
  baseURL: import.meta.env.REACT_APP_BASE_URL
});

instance.interceptors.request.use(config => {
  if (localStorage.jwtToken) {
    config.headers.set("Authorization", localStorage.jwtToken);
  }
  return config;
});

instance.interceptors.response.use(undefined, error => {
  if (error.response?.status === 401) {
    localStorage.removeItem("jwtToken");
    store.dispatch(logoutUserAction());
  }
  return Promise.reject(error);
});
