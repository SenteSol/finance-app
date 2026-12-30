import { loanActionTypes } from "../actions/loans/actions/loan.types";
import { loadingActions } from "../actions/loader/loading.actions";

const initialState = {
  summary: null,
  today: null,
  loan: {},
  error: "",
  delete: false,
  loading: false
};

const loansReducer = (state = initialState, action) => {
  switch (action.type) {
    case loadingActions.LOADING_LOANS:
      return {
        ...state,
        loading: true
      };
    case loanActionTypes.GET_LOAN_SUMMARY:
      return {
        ...state,
        summary: action.payload,
        loan: {},
        error: {},
        loading: false,
        delete: false
      };

    case loanActionTypes.GET_TODAY:
      return {
        ...state,
        today: action.payload,
        error: {},
        loading: false
      };

    case loanActionTypes.GET_LOAN:
      return {
        ...state,
        summary: null,
        loan: action.payload,
        error: {},
        loading: false,
        delete: false
      };
    case loanActionTypes.ADD_A_LOAN:
    case loanActionTypes.EDIT_A_LOAN:
      return {
        ...state,
        summary: null,
        loan: action.payload,
        error: {},
        loading: false,
        delete: false
      };
    case loanActionTypes.DELETE_A_LOAN:
      return {
        ...state,
        summary: null,
        loan: {},
        error: {}
      };
    case loanActionTypes.LOAN_REQUEST_FAILED:
      return {
        ...state,
        error: action.payload,
        loading: false
      };
    default:
      return state;
  }
};

export default loansReducer;
