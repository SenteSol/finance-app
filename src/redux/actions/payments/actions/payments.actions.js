import { instance } from "../../../../config/client";
import { getPaymentsAction, addPaymentAction, paymentActionFailed } from "./payments.types";
import { loadingPaymentsAction } from "../../loader/loading.actions";
import { request } from "../../request";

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
