import { combineReducers } from "redux";
import authReducer from "./reducers/auth.reducer";
import clientReducer from "./reducers/clients.reducer";
import loansReducer from "./reducers/loans.reducer";
import paymentsReducer from "./reducers/payments.reducer";
import { errorActions } from "./actions/errors/error.actions";
import { authActionTypes } from "./actions/auth/actions/auth.types";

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
