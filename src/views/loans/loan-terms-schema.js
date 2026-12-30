import * as Yup from "yup";
import {
  AMOUNT_REQUIRED,
  CURRENCY_REQUIRED,
  DATE_DISBURSED_REQUIRED,
  RATE_REQUIRED
} from "../../constants/views/loans";

export const termsSchema = {
  amount: Yup.number().typeError(AMOUNT_REQUIRED).positive(AMOUNT_REQUIRED).required(AMOUNT_REQUIRED),
  rate: Yup.number().typeError(RATE_REQUIRED).min(0, RATE_REQUIRED).required(RATE_REQUIRED),
  currency: Yup.string().required(CURRENCY_REQUIRED),
  dateDisbursed: Yup.string().required(DATE_DISBURSED_REQUIRED)
};
