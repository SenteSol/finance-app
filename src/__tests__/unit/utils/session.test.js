import store from "../../../redux/combineStore";
import { logoutUserAction } from "../../../redux/actions/auth/actions/auth.types";
import { restoreSession } from "../../../utils/session";
import { createToken } from "../../__fixtures__/token";

const isAuthenticated = () => store.getState().authentication.isAuthenticated;

describe("restoreSession", () => {
  beforeEach(() => {
    localStorage.clear();
    store.dispatch(logoutUserAction());
  });

  test("signs in with a valid token", () => {
    localStorage.setItem("jwtToken", createToken({ firstName: "Test" }));
    restoreSession();
    expect(isAuthenticated()).toBe(true);
  });

  test.each([
    ["expired", createToken({}, -60)],
    ["malformed", "nonsense"]
  ])("discards a token that is %s", (_, token) => {
    localStorage.setItem("jwtToken", token);
    restoreSession();
    expect(isAuthenticated()).toBe(false);
    expect(localStorage.getItem("jwtToken")).toBeNull();
  });
});
