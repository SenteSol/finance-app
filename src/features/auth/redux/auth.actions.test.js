import { getLoanDefaults, loginUser, registerUser, saveLoanDefaults } from "./auth.actions";
import { authActionTypes } from "./auth.types";
import { instance } from "../../../lib/api/client";
import { createToken } from "../../../test/fixtures/token";

const dispatch = vi.fn();
const refusal = message => ({ response: { data: { message } } });

beforeEach(() => {
  dispatch.mockClear();
  localStorage.clear();
});

test("a login keeps the token and reads the lender's name from it", async () => {
  const token = createToken({ firstName: "Test" });
  vi.spyOn(instance, "post").mockResolvedValue({ data: { token } });
  expect(await loginUser({})(dispatch)).toBe(true);
  expect(localStorage.jwtToken).toBe(token);
  expect(dispatch).toHaveBeenCalledWith({
    type: authActionTypes.LOGIN_USER,
    payload: expect.objectContaining({ firstName: "Test" })
  });
});

test.each([
  ["login", loginUser, authActionTypes.LOGIN_FAILED],
  ["registration", registerUser, authActionTypes.REGISTER_FAILED]
])("a refused %s keeps no token", async (_name, action, type) => {
  vi.spyOn(instance, "post").mockRejectedValue(refusal("No"));
  expect(await action({})(dispatch)).toBe(false);
  expect(localStorage.jwtToken).toBeUndefined();
  expect(dispatch).toHaveBeenCalledWith({ type, payload: { message: "No" } });
});

test("usual loan terms are loaded and saved, and start empty when they can't be loaded", async () => {
  const loanDefaults = { rate: 10, currency: "USD" };
  const defaultsAre = payload =>
    expect(dispatch).toHaveBeenLastCalledWith({ type: authActionTypes.SET_LOAN_DEFAULTS, payload });
  const get = vi.spyOn(instance, "get").mockResolvedValue({ data: [{ loanDefaults }] });
  await getLoanDefaults()(dispatch);
  defaultsAre(loanDefaults);
  get.mockRejectedValue(new Error("Offline"));
  await getLoanDefaults()(dispatch);
  defaultsAre({});
  const put = vi.spyOn(instance, "put").mockResolvedValue({ data: { loanDefaults } });
  await saveLoanDefaults(loanDefaults)(dispatch);
  expect(put).toHaveBeenCalledWith("auth/loan-defaults", loanDefaults);
  defaultsAre(loanDefaults);
});
