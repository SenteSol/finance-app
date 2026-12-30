import { authActionTypes } from "../actions/auth/actions/auth.types";

const initialState = {
  isAuthenticated: false,
  error: "",
  currentUser: {},
  // Unknown until they are loaded
  loanDefaults: null
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case authActionTypes.LOGIN_USER:
      return {
        ...state,
        isAuthenticated: true,
        error: {},
        currentUser: action.payload
      };

    case authActionTypes.LOGIN_FAILED:
      return {
        ...state,
        isAuthenticated: false,
        currentUser: {},
        error: action.payload
      };

    case authActionTypes.REGISTER_USER:
      return {
        ...state,
        isAuthenticated: true,
        currentUser: action.payload.user,
        error: {}
      };
    case authActionTypes.REGISTER_FAILED:
      return {
        ...state,
        error: action.payload,
        currentUser: {}
      };
    case authActionTypes.LOGOUT_USER:
      return {
        ...state,
        isAuthenticated: false,
        error: {},
        currentUser: {}
      };
    case authActionTypes.SET_LOAN_DEFAULTS:
      return {
        ...state,
        loanDefaults: action.payload
      };
    default:
      return state;
  }
};

export default authReducer;
