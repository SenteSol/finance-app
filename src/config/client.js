import axios from "axios";
import store from "../redux/combineStore";
import { logoutUserAction } from "../redux/actions/auth/actions/auth.types";

export const instance = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL
});

instance.interceptors.request.use(config => {
  const newConfig = config;
  if (localStorage.jwtToken) {
    newConfig.headers.common.Authorization = localStorage.jwtToken;
  } else {
    delete newConfig.headers.common.Authorization;
  }
  return newConfig;
});

instance.interceptors.response.use(undefined, error => {
  if (error.response?.status === 401) {
    localStorage.removeItem("jwtToken");
    store.dispatch(logoutUserAction());
  }
  return Promise.reject(error);
});
