import { instance } from "../../../../config/client";
import { getPaymentsAction, addPaymentAction, paymentActionFailed } from "./payments.types";
import { loadingPaymentsAction } from "../../loader/loading.actions";
import { request } from "../../request";
import { getLoans } from "../../loans/actions/loan.actions";

export const getPayments = loanId => dispatch => {
  dispatch(loadingPaymentsAction());
  return dispatch(
    request(
      () => instance.get(`payment/loans/${loanId}`),
      // Without any payments, the API answers with a message instead of a list
      data => getPaymentsAction(Array.isArray(data) ? data : []),
      paymentActionFailed
    )
  );
};

export const addPayment = (paymentData, loanId) =>
  request(() => instance.post(`payment/${loanId}`, paymentData), addPaymentAction, paymentActionFailed);

// Deleting a payment also changes what is owed, so both are fetched again
const refresh = loanId => dispatch => {
  dispatch(getPayments(loanId));
  dispatch(getLoans());
};

export const deletePayment = (paymentId, loanId) =>
  request(
    () => instance.delete(`payment/${paymentId}`),
    () => refresh(loanId),
    paymentActionFailed
  );
