import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Button, Menu, MenuItem } from "@mui/material";
import ConfirmDialog from "../../../components/confirm-dialog";
import { closeLoan, deleteLoan, getLoan, reopenLoan } from "../../../redux/actions/loans/actions/loan.actions";
import { canReopen, isOpen } from "../../../utils/loans";

const settle = {
  label: "Close as settled",
  title: "Close this loan as settled?",
  confirmLabel: "Close loan",
  describe: ({ totalOwed }) =>
    `Use this when you agreed to accept what was already paid. The ${totalOwed} left is no longer expected, and interest stops. You can reopen the loan later.`,
  run: ({ loanId }) => closeLoan(loanId, "settled")
};

const writeOff = {
  label: "Write off",
  title: "Write off this loan?",
  confirmLabel: "Write off loan",
  describe: ({ totalOwed }) =>
    `Use this when the client will never pay. The ${totalOwed} left is no longer expected, and interest stops. You can reopen the loan later.`,
  run: ({ loanId }) => closeLoan(loanId, "written-off")
};

const reopen = {
  label: "Reopen",
  title: "Reopen this loan?",
  confirmLabel: "Reopen loan",
  describe: ({ totalOwed }) =>
    `The ${totalOwed} left is expected again, along with the interest for the time the loan was closed.`,
  run: ({ loanId }) => reopenLoan(loanId)
};

const remove = {
  label: "Delete",
  title: "Delete this loan?",
  confirmLabel: "Delete loan",
  describe: ({ client }) => `The loan to ${client} and all its payments are removed for good. This can’t be undone.`,
  run: ({ loanId }) => deleteLoan(loanId)
};

const actionsFor = loan => [...(isOpen(loan) ? [settle, writeOff] : []), ...(canReopen(loan) ? [reopen] : []), remove];

// Everything that can be done to a loan itself, rather than to its payments
function ManageLoan({ loan }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [anchor, setAnchor] = useState(null);
  const [action, setAction] = useState(null);
  const [isAsking, setIsAsking] = useState(false);
  const closeMenu = () => setAnchor(null);

  const ask = chosen => {
    closeMenu();
    setAction(chosen);
    setIsAsking(true);
  };

  const handleConfirm = async () => {
    if (!(await dispatch(action.run(loan)))) return;
    if (action === remove) navigate("/loans");
    else dispatch(getLoan(loan.loanId));
  };

  return (
    <>
      <Button color="inherit" aria-haspopup="menu" onClick={event => setAnchor(event.currentTarget)}>
        Manage loan
      </Button>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={closeMenu}>
        <MenuItem component={Link} to={`/loans/edit-loan/${loan.loanId}`}>
          Edit
        </MenuItem>
        {actionsFor(loan).map(item => (
          <MenuItem key={item.label} onClick={() => ask(item)}>
            {item.label}
          </MenuItem>
        ))}
      </Menu>
      {action && (
        <ConfirmDialog
          open={isAsking}
          title={action.title}
          confirmLabel={action.confirmLabel}
          onConfirm={handleConfirm}
          onClose={() => setIsAsking(false)}
        >
          {action.describe(loan)}
        </ConfirmDialog>
      )}
    </>
  );
}

export default ManageLoan;
