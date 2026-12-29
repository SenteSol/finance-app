import { useDispatch } from "react-redux";
import ConfirmDelete from "../confirm-delete";
import { deleteClient } from "../../redux/actions/clients/actions/client.actions";

function DeleteClient({ clientId, clientName }) {
  const dispatch = useDispatch();
  return (
    <ConfirmDelete name={clientName} confirmLabel="Delete client" onConfirm={() => dispatch(deleteClient(clientId))}>
      The client is removed for good. Their loans and payments are kept.
    </ConfirmDelete>
  );
}

export default DeleteClient;
