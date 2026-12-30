import { useEffect, useId, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Form, Formik } from "formik";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  InputAdornment,
  Stack
} from "@mui/material";
import * as Yup from "yup";
import ErrorMessage from "../../../components/error-message";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import DateField from "../../../components/forms-ui/date-field";
import SubmitButton from "../../../components/forms-ui/submit-button";
import WhatsAppButton from "../../whatsapp/whatsapp-button";
import { AMOUNT_REQUIRED, DATE_PAID_REQUIRED } from "../constants";
import { clearErrorsAction } from "../../../redux/error.actions";
import { addPayment } from "../redux/payments.actions";
import { today } from "../../../lib/dates/dates";
import { receiptText } from "../../whatsapp/whatsapp";
import { currencyOf, formatPayment, parseAmount } from "../../../lib/money/money";

const validationSchema = Yup.object({
  amount: Yup.number().typeError(AMOUNT_REQUIRED).positive(AMOUNT_REQUIRED).required(AMOUNT_REQUIRED),
  datePaid: Yup.string().required(DATE_PAID_REQUIRED),
  comment: Yup.string()
});

// What is due today, or nothing when the client pays ahead
const suggestedAmount = ({ amountDue = "" }) => parseAmount(amountDue) || "";

function PaymentForm({ loan, onSaved, onCancel }) {
  const dispatch = useDispatch();
  const error = useSelector(state => state.payments.error);
  // Payments are always made in the currency of the loan
  const currency = currencyOf(loan.amount);

  useEffect(() => {
    dispatch(clearErrorsAction());
  }, []);

  const handleSubmit = async values => {
    if (await dispatch(addPayment({ ...values, currency }, loan.loanId))) onSaved();
  };

  return (
    <Formik
      initialValues={{ amount: suggestedAmount(loan), comment: "", datePaid: today() }}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      <Form noValidate>
        <DialogContent>
          <DialogContentText sx={{ mb: 2.5 }}>{loan.totalOwed} still owed</DialogContentText>
          <ErrorMessage error={error} />
          <Stack spacing={2.5}>
            <TextFieldWrapper
              id="amount"
              label="Amount"
              name="amount"
              autoFocus
              InputProps={{
                startAdornment: <InputAdornment position="start">{currency}</InputAdornment>,
                inputProps: { inputMode: "decimal" }
              }}
            />
            <DateField id="datePaid" label="Date paid" name="datePaid" />
            <TextFieldWrapper id="comment" label="Comment (optional)" name="comment" />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button color="inherit" onClick={onCancel}>
            Cancel
          </Button>
          <SubmitButton id="save">Save payment</SubmitButton>
        </DialogActions>
      </Form>
    </Formik>
  );
}

function SavedPayment({ loan, payment, onDone }) {
  const paid = formatPayment(payment.amountPaid, currencyOf(payment.amountPending));
  return (
    <>
      <DialogContent>
        <DialogContentText role="status">
          {parseAmount(payment.amountPending) > 0
            ? `${paid} is saved. ${payment.amountPending} is still owed.`
            : `${paid} is saved. This loan is now paid off.`}
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        <WhatsAppButton loan={loan} text={receiptText(loan, { ...payment, paid })}>
          Send receipt
        </WhatsAppButton>
        <Button variant="contained" onClick={onDone} autoFocus>
          Done
        </Button>
      </DialogActions>
    </>
  );
}

function PaymentDialog({ loan, onClose }) {
  const titleId = useId();
  const [isSaved, setIsSaved] = useState(false);
  const saved = useSelector(state => state.payments.payment.newPayment);
  const close = () => onClose(isSaved);

  return (
    <Dialog open onClose={close} fullWidth maxWidth="xs" aria-labelledby={titleId}>
      <DialogTitle id={titleId}>{isSaved ? "Payment saved" : `Payment from ${loan.client}`}</DialogTitle>
      {isSaved ? (
        <SavedPayment loan={loan} payment={saved} onDone={close} />
      ) : (
        <PaymentForm loan={loan} onSaved={() => setIsSaved(true)} onCancel={close} />
      )}
    </Dialog>
  );
}

export default PaymentDialog;
