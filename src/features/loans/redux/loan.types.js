export const loanActionTypes = {
  GET_LOAN_SUMMARY: "GET_LOAN_SUMMARY",
  GET_TODAY: "GET_TODAY",
  GET_LOAN: "GET_LOAN",
  ADD_A_LOAN: "ADD_A_LOAN",
  EDIT_A_LOAN: "EDIT_A_LOAN",
  DELETE_A_LOAN: "DELETE_A_LOAN",
  LOAN_REQUEST_FAILED: "LOAN_REQUEST_FAILED"
};

export const getLoanSummaryAction = payload => ({
  type: loanActionTypes.GET_LOAN_SUMMARY,
  payload
});

export const getTodayAction = payload => ({
  type: loanActionTypes.GET_TODAY,
  payload
});

export const getALoanAction = payload => ({
  type: loanActionTypes.GET_LOAN,
  payload
});

export const addLoanAction = payload => ({
  type: loanActionTypes.ADD_A_LOAN,
  payload
});

export const editLoanAction = payload => ({
  type: loanActionTypes.EDIT_A_LOAN,
  payload
});

export const deleteLoanAction = () => ({
  type: loanActionTypes.DELETE_A_LOAN
});

export const loanActionFailed = payload => ({
  type: loanActionTypes.LOAN_REQUEST_FAILED,
  payload
});
