import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Grid } from "@material-ui/core";
import ContentUI from "../../../components/content-ui";
import ErrorMessage from "../../../components/error-message";
import { getPayments } from "../../../redux/actions/payments/actions/payments.actions";
import { useStyles } from "./paymentStyles";
import TableList from "../../../components/table";
import { columns, section } from "../../../constants/views/payments";
import AddButton from "../../../components/addButton";

const GetPaymentsView = ({ match }) => {
  const { id } = match.params;
  const classes = useStyles();
  const dispatch = useDispatch();
  const payments = useSelector(state => state?.payments.payments);
  const error = useSelector(state => state?.payments.error);

  useEffect(() => {
    dispatch(getPayments(id));
  }, [id]);

  const cleanTableData = tableData =>
    tableData.map(({ paymentId, amountPending, previousPendingAmount, amountPaid, datePaid, comment }) => ({
      id: paymentId,
      amountPending,
      previousPendingAmount,
      amountPaid,
      datePaid,
      comment
    }));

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
        <AddButton pathname={`/payments/add-payment/${id}`} section={section} />
        <ErrorMessage error={error} />
        <TableList tableBodies={cleanTableData(payments)} tableHeaders={columns} />
      </Grid>
    </ContentUI>
  );
};

export default GetPaymentsView;
