import store from "../../../redux/combineStore";
import { instance } from "../../../config/client";
import { loginUserAction, logoutUserAction } from "../../../redux/actions/auth/actions/auth.types";
import { getLoanSummaryAction } from "../../../redux/actions/loans/actions/loan.types";
import { registerUser } from "../../../redux/actions/auth/actions/auth.actions";
import { clearErrorsAction } from "../../../redux/actions/errors/error.actions";
import { getLoanSummary } from "../../../redux/actions/loans/actions/loan.actions";
import { addPayment } from "../../../redux/actions/payments/actions/payments.actions";
import { editClient } from "../../../redux/actions/clients/actions/client.actions";
import { createToken } from "../../__fixtures__/token";

const respondWith = (status, data) => {
  instance.defaults.adapter = config => {
    const response = { status, data, config, headers: {} };
    return status < 400 ? Promise.resolve(response) : Promise.reject(Object.assign(new Error(), { response, config }));
  };
};

describe("API requests", () => {
  const { adapter } = instance.defaults;
  beforeEach(() => {
    localStorage.clear();
    store.dispatch(logoutUserAction());
  });
  afterAll(() => {
    instance.defaults.adapter = adapter;
  });

  test("a network failure stops loading and reports an error", async () => {
    instance.defaults.adapter = () => Promise.reject(new Error("Network Error"));
    await store.dispatch(getLoanSummary());
    const { loading, error } = store.getState().loans;
    expect(loading).toBe(false);
    expect(error.message).toMatch(/could not reach the server/i);
  });

  test("a rejected payment keeps the message from the server", async () => {
    respondWith(400, { message: "You cannot pay more than is owed" });
    expect(await store.dispatch(addPayment({}, "loan-1"))).toBe(false);
    expect(store.getState().payments.error.message).toBe("You cannot pay more than is owed");
  });

  test("a new page starts without the errors of the previous one", async () => {
    respondWith(400, { message: "You cannot pay more than is owed" });
    await store.dispatch(addPayment({}, "loan-1"));
    store.dispatch(clearErrorsAction());
    expect(store.getState().payments.error).toBe("");
  });

  test("editing a client stores the updated client", async () => {
    respondWith(201, { checkExistingClient: { clientName: "New name" } });
    expect(await store.dispatch(editClient({}, "client-1"))).toBe(true);
    expect(store.getState().clients.client).toEqual({ clientName: "New name" });
  });

  test("registering saves the token so that later requests are signed in", async () => {
    const token = createToken({ firstName: "Test" });
    respondWith(201, { token, user: { firstName: "Test" } });
    await store.dispatch(registerUser({}));
    expect(localStorage.getItem("jwtToken")).toBe(token);
    expect(store.getState().authentication.isAuthenticated).toBe(true);
  });

  test("an unauthorised response signs the user out", async () => {
    localStorage.setItem("jwtToken", "Bearer old");
    store.dispatch(loginUserAction({ firstName: "Test" }));
    respondWith(401, "Unauthorized");
    await store.dispatch(getLoanSummary());
    expect(localStorage.getItem("jwtToken")).toBeNull();
    expect(store.getState().authentication.isAuthenticated).toBe(false);
  });

  test("logging out clears the previous user's data", () => {
    store.dispatch(getLoanSummaryAction({ loans: 1 }));
    store.dispatch(logoutUserAction());
    expect(store.getState().loans.summary).toBeNull();
  });
});
