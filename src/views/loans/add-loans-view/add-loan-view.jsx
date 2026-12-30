import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Formik } from "formik";
import { Stack } from "@mui/material";
import * as Yup from "yup";
import ContentUI from "../../../components/content-ui";
import TablePlaceholder from "../../../components/table/table-placeholder";
import CheckboxField from "../../../components/forms-ui/checkbox-field";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import SelectField from "../../../components/forms-ui/select-field";
import DateField from "../../../components/forms-ui/date-field";
import FormPanel from "../../../components/forms-ui/form-panel";
import RepaymentFields from "../../../components/forms-ui/repayment-fields";
import {
  CLIENT_REQUIRED,
  NEW_CLIENT,
  CURRENCY_REQUIRED,
  AMOUNT_REQUIRED,
  RATE_REQUIRED,
  DATE_DISBURSED_REQUIRED
} from "../../../constants/views/loans";
import { instalmentsSchema } from "../../../constants/views/repayments";
import { CLIENT_NAME_REQUIRED, CLIENT_NUMBER_REQUIRED } from "../../../constants/views/clients";
import { CURRENCIES } from "../../../constants/currencies";
import { today } from "../../../utils/dates";
import { addLoan } from "../../../redux/actions/loans/actions/loan.actions";
import { getLoanDefaults, saveLoanDefaults } from "../../../redux/actions/auth/actions/auth.actions";
import { getClients } from "../../../redux/actions/clients/actions/client.actions";
import ClientFields from "./client-fields";

const whenNew = message =>
  Yup.string()
    .trim()
    .when("clientId", { is: NEW_CLIENT, then: schema => schema.required(message) });

const validationSchema = Yup.object({
  clientId: Yup.string().required(CLIENT_REQUIRED),
  clientName: whenNew(CLIENT_NAME_REQUIRED),
  clientContactNumber: whenNew(CLIENT_NUMBER_REQUIRED),
  amount: Yup.number().typeError(AMOUNT_REQUIRED).positive(AMOUNT_REQUIRED).required(AMOUNT_REQUIRED),
  rate: Yup.number().typeError(RATE_REQUIRED).min(0, RATE_REQUIRED).required(RATE_REQUIRED),
  currency: Yup.string().required(CURRENCY_REQUIRED),
  dateDisbursed: Yup.string().required(DATE_DISBURSED_REQUIRED),
  comment: Yup.string(),
  frequency: Yup.string(),
  instalments: Yup.mixed().when("frequency", { is: Boolean, then: () => instalmentsSchema })
});

// The lender's usual terms. The Today list depends on a plan, so without usual
// terms, new loans start with one.
const toInitialValues = ({ rate = "", currency = "", frequency = currency ? "" : "monthly", instalments = "" }) => ({
  clientId: "",
  clientName: "",
  clientContactNumber: "",
  amount: "",
  rate,
  currency,
  comment: "",
  dateDisbursed: today(),
  frequency,
  instalments,
  isUsual: false
});

const toBorrower = ({ clientId, clientName, clientContactNumber }) =>
  clientId === NEW_CLIENT ? { newClient: { clientName, clientContactNumber } } : { clientId };

const toPlan = ({ frequency, instalments }) => frequency && { frequency, instalments: Number(instalments) };

function AddLoanView() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const error = useSelector(state => state.loans.error);
  const clients = useSelector(state => state.clients.clients);

  const loanDefaults = useSelector(state => state.authentication.loanDefaults);

  useEffect(() => {
    dispatch(getClients());
    dispatch(getLoanDefaults());
  }, []);

  const handleSubmit = async (values, { resetForm }) => {
    const { amount, rate, currency, dateDisbursed, comment, isUsual } = values;
    const plan = toPlan(values);
    const loan = { ...toBorrower(values), amount, rate, currency, dateDisbursed, comment };
    if (!(await dispatch(addLoan({ ...loan, ...(plan && { repaymentPlan: plan }) })))) return;
    if (isUsual) await dispatch(saveLoanDefaults({ rate, currency, ...plan }));
    dispatch(getClients());
    resetForm();
  };

  return (
    <ContentUI title="Add loan" error={error}>
      {!loanDefaults && <TablePlaceholder />}
      {loanDefaults && (
        <Formik
          enableReinitialize
          initialValues={toInitialValues(loanDefaults)}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          <FormPanel saveLabel="Add loan" onClose={() => navigate("/loans")}>
            <ClientFields clients={clients} />
            <Stack direction="row" spacing={2}>
              <SelectField id="currency" label="Currency" name="currency" options={CURRENCIES} sx={{ maxWidth: 150 }} />
              <TextFieldWrapper id="amount" label="Amount" name="amount" inputProps={{ inputMode: "decimal" }} />
            </Stack>
            <TextFieldWrapper
              id="rate"
              label="Interest rate (%)"
              name="rate"
              helperText="Charged every 30 days on the principal left"
              inputProps={{ inputMode: "decimal" }}
            />
            <DateField id="dateDisbursed" label="Date given" name="dateDisbursed" />
            <RepaymentFields label="Repayments (optional)" />
            <TextFieldWrapper id="comment" label="Comment (optional)" name="comment" />
            <CheckboxField name="isUsual" label="Use this rate, currency and repayment plan for new loans" />
          </FormPanel>
        </Formik>
      )}
    </ContentUI>
  );
}

export default AddLoanView;
