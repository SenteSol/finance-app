import { paymentActionTypes } from "../actions/payments/actions/payments.types";

const initialState = {
  payment: {},
  error: ""
};

const paymentsReducer = (state = initialState, action) => {
  switch (action.type) {
    case paymentActionTypes.ADD_A_PAYMENT:
      return {
        ...state,
        payment: action.payload,
        error: {}
      };
    case paymentActionTypes.PAYMENT_REQUEST_FAILED:
      return {
        ...state,
        error: action.payload
      };
    default:
      return state;
  }
};

export default paymentsReducer;
