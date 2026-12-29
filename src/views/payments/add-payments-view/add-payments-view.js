import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import { InputAdornment } from "@mui/material";
import * as Yup from "yup";
import ContentUI from "../../../components/content-ui";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import DateField, { today } from "../../../components/forms-ui/date-field";
import FormPanel from "../../../components/forms-ui/form-panel";
import { AMOUNT_REQUIRED, DATE_PAID_REQUIRED } from "../../../constants/views/payments";
import { addPayment } from "../../../redux/actions/payments/actions/payments.actions";
import { currencyOf } from "../../../utils/money";
import { useLoan } from "../use-loan";

const validationSchema = Yup.object({
  amount: Yup.number().typeError(AMOUNT_REQUIRED).positive(AMOUNT_REQUIRED).required(AMOUNT_REQUIRED),
  datePaid: Yup.string().required(DATE_PAID_REQUIRED),
  comment: Yup.string()
});

function AddPaymentsView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const error = useSelector(state => state.payments.error);
  const loan = useLoan(id);
  // Payments are always made in the currency of the loan
  const currency = loan && currencyOf(loan.amount);
  const showPayments = () => navigate(`/payments/${id}`);

  const handleSubmit = async values => {
    if (await dispatch(addPayment({ ...values, currency }, id))) showPayments();
  };

  return (
    <ContentUI
      title={loan ? `Add payment from ${loan.client}` : "Add payment"}
      subtitle={loan && `${loan.totalOwed} still owed`}
      error={error}
    >
      <Formik
        initialValues={{ amount: "", comment: "", datePaid: today() }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <FormPanel saveLabel="Add payment" onClose={showPayments} disabled={!loan}>
          <TextFieldWrapper
            id="amount"
            label="Amount"
            name="amount"
            InputProps={{
              startAdornment: <InputAdornment position="start">{currency}</InputAdornment>,
              inputProps: { inputMode: "decimal" }
            }}
          />
          <DateField id="datePaid" label="Date paid" name="datePaid" />
          <TextFieldWrapper id="comment" label="Comment (optional)" name="comment" />
        </FormPanel>
      </Formik>
    </ContentUI>
  );
}

export default AddPaymentsView;
