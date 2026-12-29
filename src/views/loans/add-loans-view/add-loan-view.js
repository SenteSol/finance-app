import React, { useEffect } from "react";
import { useHistory } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { Formik } from "formik";
import dayjs from "dayjs";
import * as Yup from "yup";
import ContentUI from "../../../components/content-ui";
import ErrorMessage from "../../../components/error-message";
import AddLoan from "./add-loan";
import {
  CLIENT_REQUIRED,
  CURRENCY_REQUIRED,
  AMOUNT_REQUIRED,
  RATE_REQUIRED,
  DATE_DISBURSED_REQUIRED
} from "../../../constants/views/loans";
import { addLoan } from "../../../redux/actions/loans/actions/loan.actions";
import { getClients } from "../../../redux/actions/clients/actions/client.actions";

const validationSchema = Yup.object({
  client: Yup.string().required(CLIENT_REQUIRED),
  amount: Yup.number().typeError(AMOUNT_REQUIRED).positive(AMOUNT_REQUIRED).required(AMOUNT_REQUIRED),
  rate: Yup.number().typeError(RATE_REQUIRED).min(0, RATE_REQUIRED).required(RATE_REQUIRED),
  currency: Yup.string().required(CURRENCY_REQUIRED),
  dateDisbursed: Yup.date().typeError(DATE_DISBURSED_REQUIRED).required(DATE_DISBURSED_REQUIRED),
  comment: Yup.string()
});

const AddLoanView = () => {
  const history = useHistory();
  const dispatch = useDispatch();
  const error = useSelector(state => state.loans.error);
  const clients = useSelector(state => state.clients.clients);

  useEffect(() => {
    dispatch(getClients());
  }, []);

  const initialValues = { client: "", amount: "", rate: "", currency: "", comment: "", dateDisbursed: new Date() };

  const handleSubmit = async (values, { resetForm }) => {
    const dateDisbursed = dayjs(values.dateDisbursed).format("YYYY-MM-DD");
    if (await dispatch(addLoan({ ...values, dateDisbursed }))) resetForm();
  };

  return (
    <ContentUI>
      <ErrorMessage error={error} />
      <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        <AddLoan clientNames={clients.map(({ clientName }) => clientName)} onClose={() => history.push("/loans")} />
      </Formik>
    </ContentUI>
  );
};

export default AddLoanView;
