export const loadingActions = {
  LOADING_CLIENTS: "LOADING_CLIENTS",
  LOADING_LOANS: "LOADING_LOANS",
  LOADING_PAYMENTS: "LOADING_PAYMENTS"
};

export const loadingClientsAction = () => ({ type: loadingActions.LOADING_CLIENTS });

export const loadingLoansAction = () => ({ type: loadingActions.LOADING_LOANS });

export const loadingPaymentsAction = () => ({ type: loadingActions.LOADING_PAYMENTS });
