import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";
import ContentUI from "../../../layouts/content-ui";
import FormPanel from "../../../components/forms-ui/form-panel";
import RepaymentFields from "../../../features/loans/repayments/repayment-fields";
import SelectField from "../../../components/forms-ui/select-field";
import { FREQUENCY_REQUIRED, instalmentsSchema } from "../../../features/loans/repayments/constants";
import { editLoan } from "../../../features/loans/redux/loan.actions";
import { today } from "../../../lib/dates/dates";
import { useLoan } from "../../../features/loans/use-loan";

const START_REQUIRED = "Choose when the plan starts";

const validationSchema = Yup.object({
  frequency: Yup.string().required(FREQUENCY_REQUIRED),
  instalments: instalmentsSchema,
  startDate: Yup.string().required(START_REQUIRED)
});

const toStartOptions = loan => {
  const options = [{ value: today(), label: `Today, for the ${loan.totalOwed} still owed` }];
  if (loan.dateDisbursed === today()) return options;
  return [...options, { value: loan.dateDisbursed, label: `The day the loan was given (${loan.dateDisbursed})` }];
};

function RepaymentPlanView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const error = useSelector(state => state.loans.error);
  const loan = useLoan(id);
  const showLoan = () => navigate(`/payments/${id}`);

  const handleSubmit = async ({ instalments, ...plan }) => {
    const repaymentPlan = { ...plan, instalments: Number(instalments) };
    if (await dispatch(editLoan({ repaymentPlan }, id))) showLoan();
  };

  return (
    <ContentUI
      title={loan ? `Repayment plan for ${loan.client}` : "Repayment plan"}
      subtitle="Setting a plan does not change what is owed"
      error={error}
    >
      <Formik
        initialValues={{ frequency: "", instalments: "", startDate: today() }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <FormPanel saveLabel="Save plan" onClose={showLoan} disabled={!loan}>
          <RepaymentFields label="Repayments" />
          <SelectField
            id="startDate"
            label="Starting from"
            name="startDate"
            options={loan ? toStartOptions(loan) : []}
          />
        </FormPanel>
      </Formik>
    </ContentUI>
  );
}

export default RepaymentPlanView;
