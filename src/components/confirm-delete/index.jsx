import { useId, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Tooltip
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/DeleteOutline";

// A delete button that asks for confirmation, with the consequences as children
function ConfirmDelete({ name, confirmLabel, onConfirm, children }) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const handleConfirm = () => {
    onConfirm();
    close();
  };

  return (
    <>
      <Tooltip title="Delete">
        <IconButton aria-label={`Delete ${name}`} onClick={() => setOpen(true)}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={close} aria-labelledby={titleId}>
        <DialogTitle id={titleId}>Delete {name}?</DialogTitle>
        <DialogContent>
          <DialogContentText>{children}</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button color="inherit" onClick={close}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleConfirm}>
            {confirmLabel}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default ConfirmDelete;
