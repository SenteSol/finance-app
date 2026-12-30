import { instance } from "../../../lib/api/client";
import {
  getLoanSummaryAction,
  getTodayAction,
  getALoanAction,
  addLoanAction,
  editLoanAction,
  deleteLoanAction,
  loanActionFailed
} from "./loan.types";
import { loadingLoansAction } from "../../../redux/loading.actions";
import { request } from "../../../lib/api/request";

export const getLoanSummary = () => dispatch => {
  dispatch(loadingLoansAction());
  return dispatch(request(() => instance.get("finance/summary"), getLoanSummaryAction, loanActionFailed));
};

export const getToday = () => dispatch => {
  dispatch(loadingLoansAction());
  return dispatch(request(() => instance.get("finance/today"), getTodayAction, loanActionFailed));
};

export const getLoan = loanId => request(() => instance.get(`finance/${loanId}`), getALoanAction, loanActionFailed);

export const addLoan = loanData => request(() => instance.post("finance", loanData), addLoanAction, loanActionFailed);

export const editLoan = (loanData, loanId) =>
  request(
    () => instance.put(`finance/${loanId}`, loanData),
    ({ message }) => editLoanAction(message),
    loanActionFailed
  );

export const closeLoan = (loanId, reason) =>
  request(
    () => instance.post(`finance/${loanId}/close`, { reason }),
    ({ loan }) => editLoanAction(loan),
    loanActionFailed
  );

export const reopenLoan = loanId =>
  request(
    () => instance.post(`finance/${loanId}/reopen`),
    ({ loan }) => editLoanAction(loan),
    loanActionFailed
  );

export const deleteLoan = loanId =>
  request(() => instance.delete(`finance/${loanId}`), deleteLoanAction, loanActionFailed);
