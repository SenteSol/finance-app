import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";
import ContentUI from "../../../layouts/content-ui";
import TablePlaceholder from "../../../components/table/table-placeholder";
import CheckboxField from "../../../components/forms-ui/checkbox-field";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import FormPanel from "../../../components/forms-ui/form-panel";
import RepaymentFields from "../../../features/loans/repayments/repayment-fields";
import { CLIENT_REQUIRED, NEW_CLIENT } from "../../../features/loans/constants";
import { instalmentsSchema } from "../../../features/loans/repayments/constants";
import { CLIENT_NAME_REQUIRED, CLIENT_NUMBER_REQUIRED } from "../../../features/clients/constants";
import { today } from "../../../lib/dates/dates";
import { addLoan } from "../../../features/loans/redux/loan.actions";
import { getLoanDefaults, saveLoanDefaults } from "../../../features/auth/redux/auth.actions";
import { getClients } from "../../../features/clients/redux/client.actions";
import LoanTermsFields from "../../../features/loans/loan-form/loan-terms-fields";
import { termsSchema } from "../../../features/loans/loan-form/loan-terms-schema";
import ClientFields from "../../../features/loans/loan-form/client-fields";

const whenNew = message =>
  Yup.string()
    .trim()
    .when("clientId", { is: NEW_CLIENT, then: schema => schema.required(message) });

const validationSchema = Yup.object({
  clientId: Yup.string().required(CLIENT_REQUIRED),
  clientName: whenNew(CLIENT_NAME_REQUIRED),
  clientContactNumber: whenNew(CLIENT_NUMBER_REQUIRED),
  ...termsSchema,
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
            <LoanTermsFields />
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
