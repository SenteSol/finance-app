import { combineReducers } from "redux";
import authReducer from "./reducers/auth.reducer";
import clientReducer from "./reducers/clients.reducer";
import loansReducer from "./reducers/loans.reducer";
import paymentsReducer from "./reducers/payments.reducer";
import { authActionTypes } from "./actions/auth/actions/auth.types";

const appReducer = combineReducers({
  authentication: authReducer,
  clients: clientReducer,
  loans: loansReducer,
  payments: paymentsReducer
});

// Logging out resets everything so that the next user starts with a clean slate
const mainReducer = (state, action) =>
  appReducer(action.type === authActionTypes.LOGOUT_USER ? undefined : state, action);

export default mainReducer;
