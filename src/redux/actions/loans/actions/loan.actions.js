import { instance } from "../../../../config/client";
import { getLoansAction, addLoanAction, loanActionFailed } from "./loan.types";
import { loadingLoansAction } from "../../loader/loading.actions";
import { request } from "../../request";

export const getLoans = () => dispatch => {
  dispatch(loadingLoansAction());
  return dispatch(request(() => instance.get("finance/manager/email"), getLoansAction, loanActionFailed));
};

export const addLoan = loanData => request(() => instance.post("finance", loanData), addLoanAction, loanActionFailed);
