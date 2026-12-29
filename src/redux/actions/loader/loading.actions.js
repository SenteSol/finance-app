export const loadingActions = {
  LOADING_CLIENTS: "LOADING_CLIENTS",
  LOADING_LOANS: "LOADING_LOANS"
};

export const loadingClientsAction = () => ({ type: loadingActions.LOADING_CLIENTS });

export const loadingLoansAction = () => ({ type: loadingActions.LOADING_LOANS });
