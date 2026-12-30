import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Formik } from "formik";
import { Stack } from "@mui/material";
import * as Yup from "yup";
import ContentUI from "../../../components/content-ui";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import SelectField from "../../../components/forms-ui/select-field";
import DateField from "../../../components/forms-ui/date-field";
import FormPanel from "../../../components/forms-ui/form-panel";
import RepaymentFields from "../../../components/forms-ui/repayment-fields";
import {
  CLIENT_REQUIRED,
  CURRENCY_REQUIRED,
  AMOUNT_REQUIRED,
  RATE_REQUIRED,
  DATE_DISBURSED_REQUIRED
} from "../../../constants/views/loans";
import { instalmentsSchema } from "../../../constants/views/repayments";
import { CURRENCIES } from "../../../constants/currencies";
import { today } from "../../../utils/dates";
import { addLoan } from "../../../redux/actions/loans/actions/loan.actions";
import { getClients } from "../../../redux/actions/clients/actions/client.actions";

const validationSchema = Yup.object({
  clientId: Yup.string().required(CLIENT_REQUIRED),
  amount: Yup.number().typeError(AMOUNT_REQUIRED).positive(AMOUNT_REQUIRED).required(AMOUNT_REQUIRED),
  rate: Yup.number().typeError(RATE_REQUIRED).min(0, RATE_REQUIRED).required(RATE_REQUIRED),
  currency: Yup.string().required(CURRENCY_REQUIRED),
  dateDisbursed: Yup.string().required(DATE_DISBURSED_REQUIRED),
  comment: Yup.string(),
  frequency: Yup.string(),
  instalments: Yup.mixed().when("frequency", { is: Boolean, then: () => instalmentsSchema })
});

// Clients who share a name are told apart by their email
const toClientOptions = clients =>
  clients.map(({ clientId, clientName, clientContactEmail }) => {
    const isShared = clients.filter(client => client.clientName === clientName).length > 1;
    return { value: clientId, label: isShared ? `${clientName} (${clientContactEmail})` : clientName };
  });

function AddLoanView() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const error = useSelector(state => state.loans.error);
  const clients = useSelector(state => state.clients.clients);

  useEffect(() => {
    dispatch(getClients());
  }, []);

  const initialValues = {
    clientId: "",
    amount: "",
    rate: "",
    currency: "",
    comment: "",
    dateDisbursed: today(),
    // The Today list depends on a plan, so new loans start with one
    frequency: "monthly",
    instalments: ""
  };

  const handleSubmit = async ({ frequency, instalments, ...loan }, { resetForm }) => {
    const plan = frequency && { repaymentPlan: { frequency, instalments: Number(instalments) } };
    if (await dispatch(addLoan({ ...loan, ...plan }))) resetForm();
  };

  return (
    <ContentUI title="Add loan" error={error}>
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        <FormPanel saveLabel="Add loan" onClose={() => navigate("/loans")}>
          <SelectField id="client" label="Client" name="clientId" options={toClientOptions(clients)} />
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
        </FormPanel>
      </Formik>
    </ContentUI>
  );
}

export default AddLoanView;
