import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import ContentUI from "../../../components/content-ui";
import ConfirmDelete from "../../../components/confirm-delete";
import EmptyState from "../../../components/empty-state";
import LinkButton from "../../../components/link-button";
import RecordPayment from "../../../components/record-payment";
import TableList from "../../../components/table";
import { getLoan } from "../../../redux/actions/loans/actions/loan.actions";
import { columns } from "../../../constants/views/payments";
import { describeBalance, isOpen } from "../../../utils/loans";
import { currencyOf, formatPayment } from "../../../utils/money";
import { usePagedList } from "../../../utils/use-paged-list";
import { useLoan } from "../use-loan";
import ManageLoan from "./manage-loan";
import RepaymentPlan from "./repayment-plan";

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
  const loanError = useSelector(state => state.loans.error);
  const loan = useLoan(id);
  const list = usePagedList(`payment/loans/${id}`);

  const handlePaid = () => {
    list.reload();
    dispatch(getLoan(id));
  };

  // Deleting a payment also changes what is owed
  const handleDelete = async paymentId => {
    if (await list.remove(`payment/${paymentId}`)) dispatch(getLoan(id));
  };

  return (
    <ContentUI
      title={loan ? `Payments from ${loan.client}` : "Payments"}
      subtitle={loan && describeBalance(loan)}
      error={list.error ?? loanError}
      loading={list.loading}
      action={
        <>
          <LinkButton to="/loans" variant="text" color="inherit">
            Back to loans
          </LinkButton>
          {loan && <ManageLoan loan={loan} />}
          {loan && isOpen(loan) && <RecordPayment loan={loan} onSaved={handlePaid} />}
        </>
      }
    >
      {loan && <RepaymentPlan loan={loan} />}
      <TableList
        columns={columns}
        list={list}
        toRow={payment => toRow(payment, handleDelete)}
        empty={<EmptyState title="No payments yet">Record a payment when this client pays you back.</EmptyState>}
      />
    </ContentUI>
  );
}

export default GetPaymentsView;
