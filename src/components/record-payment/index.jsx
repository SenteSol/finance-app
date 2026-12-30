import { useState } from "react";
import { Button, IconButton, Tooltip } from "@mui/material";
import PaymentIcon from "@mui/icons-material/PaymentsOutlined";
import PaymentDialog from "./payment-dialog";

// A button that records a payment on a loan without leaving the page.
// `onSaved` runs once the dialog is closed, so that the page can refresh.
function RecordPayment({ loan, onSaved, compact, ...props }) {
  const [open, setOpen] = useState(false);
  const show = () => setOpen(true);

  const handleClose = isSaved => {
    setOpen(false);
    if (isSaved) onSaved();
  };

  return (
    <>
      {compact ? (
        <Tooltip title="Record payment">
          <IconButton aria-label={`Record payment from ${loan.client}`} onClick={show}>
            <PaymentIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Button variant="contained" onClick={show} {...props}>
          Record payment
        </Button>
      )}
      {open && <PaymentDialog loan={loan} onClose={handleClose} />}
    </>
  );
}

export default RecordPayment;
