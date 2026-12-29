import React from "react";
import { Link } from "react-router-dom";
import { useHistory } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Formik } from "formik";
import * as Yup from "yup";
import { Button, Grid } from "@material-ui/core";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";
import dayjs from "dayjs";
import AddPayments from "./add-payments";
import ContentUI from "../../../components/content-ui";
import ErrorMessage from "../../../components/error-message";
import { useStyles as useButtonStyles } from "../../../components/addButton/addButtonStyles";
import { useStyles } from "../get-payments-view/paymentStyles";
import { AMOUNT_REQUIRED, CURRENCY_REQUIRED, DATE_PAID_REQUIRED } from "../../../constants/views/payments";
import { addPayment } from "../../../redux/actions/payments/actions/payments.actions";

const validationSchema = Yup.object({
  amount: Yup.number().typeError(AMOUNT_REQUIRED).positive(AMOUNT_REQUIRED).required(AMOUNT_REQUIRED),
  comment: Yup.string(),
  datePaid: Yup.date().typeError(DATE_PAID_REQUIRED).required(DATE_PAID_REQUIRED),
  currency: Yup.string().required(CURRENCY_REQUIRED)
});

const AddPaymentsView = ({ match }) => {
  const { id } = match.params;
  const history = useHistory();
  const dispatch = useDispatch();
  const classes = useStyles();
  const buttonClasses = useButtonStyles();
  const error = useSelector(state => state.payments.error);
  const loanPath = `/payments/${id}`;

  const initialValues = { amount: "", comment: "", currency: "", datePaid: new Date() };

  const handleSubmit = async (values, { resetForm }) => {
    const datePaid = dayjs(values.datePaid).format("YYYY-MM-DD");
    if (await dispatch(addPayment({ ...values, datePaid }, id))) resetForm();
  };

  return (
    <ContentUI>
      <Grid
        container
        direction="row"
        justifyContent="flex-start"
        alignItems="flex-start"
        xs={12}
        spacing={3}
        className={classes.clientGrid}
      >
        <span className={buttonClasses.addButtonComponent}>
          <Link to={loanPath} className={buttonClasses.link}>
            <Button variant="contained" className={buttonClasses.addButton}>
              <ArrowBackIcon className={buttonClasses.addIcon} />
              <strong>Go Back</strong>
            </Button>
          </Link>
        </span>
        <ErrorMessage error={error} />
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
          <AddPayments onClose={() => history.push(loanPath)} />
        </Formik>
      </Grid>
    </ContentUI>
  );
};

export default AddPaymentsView;
