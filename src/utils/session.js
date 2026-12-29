import { jwtDecode } from "jwt-decode";
import store from "../redux/combineStore";
import { loginUserAction } from "../redux/actions/auth/actions/auth.types";

const decodeActiveToken = token => {
  try {
    const decoded = jwtDecode(token);
    return decoded.exp * 1000 > Date.now() ? decoded : null;
  } catch {
    return null;
  }
};

export const restoreSession = () => {
  const { jwtToken } = localStorage;
  if (!jwtToken) return;
  const decoded = decodeActiveToken(jwtToken);
  if (decoded) {
    store.dispatch(loginUserAction(decoded));
  } else {
    localStorage.removeItem("jwtToken");
  }
};
