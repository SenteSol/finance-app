import React, { useState } from "react";
import { useDispatch } from "react-redux";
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
import { DeleteOutline as DeleteIcon } from "@mui/icons-material";
import { deleteClient } from "../../redux/actions/clients/actions/client.actions";

function DeleteClient({ clientId, clientName }) {
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  const handleDelete = () => {
    dispatch(deleteClient(clientId));
    close();
  };

  return (
    <>
      <Tooltip title="Delete">
        <IconButton aria-label={`Delete ${clientName}`} onClick={() => setOpen(true)}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      <Dialog open={open} onClose={close} aria-labelledby="delete-client-title">
        <DialogTitle id="delete-client-title">Delete {clientName}?</DialogTitle>
        <DialogContent>
          <DialogContentText>The client is removed for good. Their loans and payments are kept.</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button color="inherit" onClick={close}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleDelete}>
            Delete client
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default DeleteClient;
