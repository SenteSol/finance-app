import { Link } from "react-router-dom";
import { IconButton, Tooltip } from "@mui/material";
import EditIcon from "@mui/icons-material/EditOutlined";
import ContentUI from "../../../layouts/content-ui";
import ConfirmDelete from "../../../components/confirm-delete";
import EmptyState from "../../../components/empty-state";
import LinkButton from "../../../components/link-button";
import TableList from "../../../components/table";
import { columns, filters } from "../../../features/clients/constants";
import { usePagedList } from "../../../lib/api/use-paged-list";

const toRow = (
  { clientId, clientName, clientContactEmail, clientContactNumber, address, city, country },
  onDelete
) => ({
  id: clientId,
  name: <strong>{clientName}</strong>,
  email: clientContactEmail,
  number: clientContactNumber,
  address: [address, city].filter(Boolean).join(", "),
  country,
  actions: (
    <>
      <Tooltip title="Edit">
        <IconButton component={Link} to={`/clients/edit-client/${clientId}`} aria-label={`Edit ${clientName}`}>
          <EditIcon />
        </IconButton>
      </Tooltip>
      <ConfirmDelete name={clientName} confirmLabel="Delete client" onConfirm={() => onDelete(`client/${clientId}`)}>
        The client is removed for good. Their loans and payments are kept.
      </ConfirmDelete>
    </>
  )
});

function ClientsView() {
  const list = usePagedList("client/manager/email");

  return (
    <ContentUI
      title="Clients"
      error={list.error}
      loading={list.loading}
      action={<LinkButton to="/clients/add-client">Add client</LinkButton>}
    >
      <TableList
        columns={columns}
        list={list}
        toRow={client => toRow(client, list.remove)}
        searchLabel="Search clients"
        filters={filters}
        alwaysPaged
        empty={<EmptyState title="No clients yet">Add the first person or business you lend to.</EmptyState>}
      />
    </ContentUI>
  );
}

export default ClientsView;
