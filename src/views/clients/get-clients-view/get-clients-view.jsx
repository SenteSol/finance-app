import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { IconButton, Tooltip } from "@mui/material";
import EditIcon from "@mui/icons-material/EditOutlined";
import ContentUI from "../../../components/content-ui";
import DeleteClient from "../../../components/delete-client";
import EmptyState from "../../../components/empty-state";
import LinkButton from "../../../components/link-button";
import TableList from "../../../components/table";
import { getClients } from "../../../redux/actions/clients/actions/client.actions";
import { columns } from "../../../constants/views/clients";

const toRow = ({ clientId, clientName, clientContactEmail, clientContactNumber, address, city, country }) => ({
  id: clientId,
  searchText: [clientName, clientContactEmail, clientContactNumber, address, city, country].join(" "),
  name: <strong>{clientName}</strong>,
  email: clientContactEmail,
  number: clientContactNumber,
  address: `${address}, ${city}`,
  country,
  actions: (
    <>
      <Tooltip title="Edit">
        <IconButton component={Link} to={`/clients/edit-client/${clientId}`} aria-label={`Edit ${clientName}`}>
          <EditIcon />
        </IconButton>
      </Tooltip>
      <DeleteClient clientId={clientId} clientName={clientName} />
    </>
  )
});

function ClientsView() {
  const dispatch = useDispatch();
  const clients = useSelector(state => state?.clients.clients);
  const error = useSelector(state => state?.clients.error);
  const loading = useSelector(state => state?.clients.loading);
  const deleted = useSelector(state => state?.clients.delete);

  useEffect(() => {
    dispatch(getClients());
  }, []);

  useEffect(() => {
    if (deleted) dispatch(getClients());
  }, [deleted]);

  return (
    <ContentUI
      title="Clients"
      error={error}
      loading={loading}
      action={<LinkButton to="/clients/add-client">Add client</LinkButton>}
    >
      <TableList
        columns={columns}
        rows={clients.map(toRow)}
        loading={loading}
        searchLabel="Search clients"
        empty={<EmptyState title="No clients yet">Add the first person or business you lend to.</EmptyState>}
      />
    </ContentUI>
  );
}

export default ClientsView;
