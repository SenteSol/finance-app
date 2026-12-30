import { instance } from "../../../lib/api/client";
import { addPaymentAction, paymentActionFailed } from "./payments.types";
import { request } from "../../../lib/api/request";

export const addPayment = (paymentData, loanId) =>
  request(() => instance.post(`payment/${loanId}`, paymentData), addPaymentAction, paymentActionFailed);
