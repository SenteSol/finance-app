import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ContentUI from "../../../components/content-ui";
import ConfirmDelete from "../../../components/confirm-delete";
import EmptyState from "../../../components/empty-state";
import LinkButton from "../../../components/link-button";
import TableList from "../../../components/table";
import { deletePayment, getPayments } from "../../../redux/actions/payments/actions/payments.actions";
import { columns } from "../../../constants/views/payments";
import { currencyOf, formatPayment } from "../../../utils/money";
import { useLoan } from "../use-loan";

const toRow = (payment, onDelete) => {
  const amountPaid = formatPayment(payment.amountPaid, currencyOf(payment.amountPending));
  return {
    ...payment,
    id: payment.paymentId,
    amountPaid: <strong>{amountPaid}</strong>,
    actions: (
      <ConfirmDelete
        name={`payment of ${amountPaid}`}
        confirmLabel="Delete payment"
        onConfirm={() => onDelete(payment.paymentId)}
      >
        The money goes back onto what the client owes. Interest already charged stays the same.
      </ConfirmDelete>
    )
  };
};

function GetPaymentsView() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const loan = useLoan(id);
  const { payments, error, loading } = useSelector(state => state.payments);

  useEffect(() => {
    dispatch(getPayments(id));
  }, [id]);

  const handleDelete = paymentId => dispatch(deletePayment(paymentId, id));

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
        rows={payments.map(payment => toRow(payment, handleDelete))}
        loading={loading}
        empty={<EmptyState title="No payments yet">Record a payment when this client pays you back.</EmptyState>}
      />
    </ContentUI>
  );
}

export default GetPaymentsView;
