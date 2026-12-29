import { instance } from "../../../../config/client";
import { getLoansAction, getALoanAction, addLoanAction, editLoanAction, loanActionFailed } from "./loan.types";
import { loadingLoansAction } from "../../loader/loading.actions";
import { request } from "../../request";

export const getLoans = () => dispatch => {
  dispatch(loadingLoansAction());
  return dispatch(request(() => instance.get("finance/manager/email"), getLoansAction, loanActionFailed));
};

export const getLoan = loanId => request(() => instance.get(`finance/${loanId}`), getALoanAction, loanActionFailed);

export const addLoan = loanData => request(() => instance.post("finance", loanData), addLoanAction, loanActionFailed);

export const editLoan = (loanData, loanId) =>
  request(
    () => instance.put(`finance/${loanId}`, loanData),
    ({ message }) => editLoanAction(message),
    loanActionFailed
  );
