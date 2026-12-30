import { useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import DeleteIcon from "@mui/icons-material/DeleteOutline";
import ConfirmDialog from "../confirm-dialog";

// A delete button that asks for confirmation, with the consequences as children
function ConfirmDelete({ name, confirmLabel, onConfirm, children }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Tooltip title="Delete">
        <IconButton aria-label={`Delete ${name}`} onClick={() => setOpen(true)}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      <ConfirmDialog
        open={open}
        title={`Delete ${name}?`}
        confirmLabel={confirmLabel}
        onConfirm={onConfirm}
        onClose={() => setOpen(false)}
      >
        {children}
      </ConfirmDialog>
    </>
  );
}

export default ConfirmDelete;
