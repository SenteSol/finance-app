import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import { Alert } from "@mui/material";
import * as Yup from "yup";
import ContentUI from "../../../layouts/content-ui";
import FormPanel from "../../../components/forms-ui/form-panel";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import TablePlaceholder from "../../../components/table/table-placeholder";
import { editLoan } from "../../../features/loans/redux/loan.actions";
import { isOpen } from "../../../features/loans/loan-status/loan-status";
import { currencyOf, parseAmount } from "../../../lib/money/money";
import { useLoan } from "../../../features/loans/use-loan";
import LoanTermsFields from "../../../features/loans/loan-form/loan-terms-fields";
import { termsSchema } from "../../../features/loans/loan-form/loan-terms-schema";

const toValues = ({ amount, rate, dateDisbursed, comment = "" }) => ({
  amount: parseAmount(amount),
  currency: currencyOf(amount),
  rate: parseFloat(rate),
  dateDisbursed,
  comment
});

// Changed terms make the API work out the balance again, so only what really
// changed is sent
const findChanges = (values, initialValues) =>
  Object.fromEntries(Object.entries(values).filter(([name, value]) => String(value) !== String(initialValues[name])));

// The balance can only be worked out again while nothing has been paid
const canChangeTerms = loan => isOpen(loan) && !loan.hasPayments;

function EditLoanView() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const error = useSelector(state => state.loans.error);
  const loan = useLoan(id);
  const showLoan = () => navigate(`/payments/${id}`);

  const handleSubmit = async values => {
    const changes = findChanges(values, toValues(loan));
    if (Object.keys(changes).length === 0 || (await dispatch(editLoan(changes, id)))) showLoan();
  };

  return (
    <ContentUI title={loan ? `Edit loan to ${loan.client}` : "Edit loan"} error={error}>
      {!loan && <TablePlaceholder />}
      {loan && (
        <Formik
          initialValues={toValues(loan)}
          validationSchema={Yup.object({ ...termsSchema, comment: Yup.string() })}
          onSubmit={handleSubmit}
        >
          <FormPanel saveLabel="Save changes" onClose={showLoan}>
            {canChangeTerms(loan) ? (
              <>
                <Alert severity="info">
                  If you change the amount, rate or date, what is owed is worked out again from the day the loan was
                  given.
                </Alert>
                <LoanTermsFields />
              </>
            ) : (
              <Alert severity="info">
                {isOpen(loan)
                  ? "The amount, rate and date can’t change once there are payments. Delete the payments first to correct them."
                  : "This loan is closed, so only its comment can change."}
              </Alert>
            )}
            <TextFieldWrapper id="comment" label="Comment (optional)" name="comment" />
          </FormPanel>
        </Formik>
      )}
    </ContentUI>
  );
}

export default EditLoanView;
