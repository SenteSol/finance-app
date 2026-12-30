import { combineReducers } from "redux";
import authReducer from "../features/auth/redux/auth.reducer";
import clientReducer from "../features/clients/redux/clients.reducer";
import loansReducer from "../features/loans/redux/loans.reducer";
import paymentsReducer from "../features/payments/redux/payments.reducer";
import { errorActions } from "./error.actions";
import { authActionTypes } from "../features/auth/redux/auth.types";

const appReducer = combineReducers({
  authentication: authReducer,
  clients: clientReducer,
  loans: loansReducer,
  payments: paymentsReducer
});

const withoutErrors = state =>
  Object.fromEntries(Object.entries(state).map(([name, slice]) => [name, { ...slice, error: "" }]));

const mainReducer = (state, action) => {
  // Logging out resets everything so that the next user starts with a clean slate
  if (action.type === authActionTypes.LOGOUT_USER) return appReducer(undefined, action);
  if (action.type === errorActions.CLEAR_ERRORS) return withoutErrors(state);
  return appReducer(state, action);
};

export default mainReducer;
