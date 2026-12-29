import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ContentUI from "../../../components/content-ui";
import EmptyState from "../../../components/empty-state";
import LinkButton from "../../../components/link-button";
import TableList from "../../../components/table";
import { getPayments } from "../../../redux/actions/payments/actions/payments.actions";
import { columns } from "../../../constants/views/payments";
import { currencyOf, formatPayment } from "../../../utils/money";
import { useLoan } from "../use-loan";

const toRow = payment => ({
  ...payment,
  id: payment.paymentId,
  amountPaid: <strong>{formatPayment(payment.amountPaid, currencyOf(payment.amountPending))}</strong>
});

function GetPaymentsView() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const loan = useLoan(id);
  const { payments, error, loading } = useSelector(state => state.payments);

  useEffect(() => {
    dispatch(getPayments(id));
  }, [id]);

  return (
    <ContentUI
      title={loan ? `Payments from ${loan.client}` : "Payments"}
      subtitle={loan && `${loan.totalOwed} still owed of ${loan.amount} lent`}
      error={error}
      loading={loading}
      action={
        <>
          <LinkButton to="/loans" variant="text" color="inherit">
            Back to loans
          </LinkButton>
          <LinkButton to={`/payments/add-payment/${id}`}>Add payment</LinkButton>
        </>
      }
    >
      <TableList
        columns={columns}
        rows={payments.map(toRow)}
        loading={loading}
        empty={<EmptyState title="No payments yet">Record a payment when this client pays you back.</EmptyState>}
      />
    </ContentUI>
  );
}

export default GetPaymentsView;
