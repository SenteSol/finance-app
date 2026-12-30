import { useFormikContext } from "formik";
import { Alert, Button, Stack } from "@mui/material";
import SelectField from "../../../components/forms-ui/select-field";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import { NEW_CLIENT } from "../../../constants/views/loans";
import { findSameClient } from "../../../utils/clients";

// Clients who share a name are told apart by their email or phone number
const toClientOptions = clients =>
  clients.map(({ clientId, clientName, clientContactEmail, clientContactNumber }) => {
    const isShared = clients.filter(client => client.clientName === clientName).length > 1;
    const label = isShared ? `${clientName} (${clientContactEmail || clientContactNumber})` : clientName;
    return { value: clientId, label };
  });

function SameClientWarning({ client }) {
  const { setFieldValue } = useFormikContext();
  return (
    <Alert
      severity="warning"
      action={
        <Button color="inherit" size="small" onClick={() => setFieldValue("clientId", client.clientId)}>
          Use this client
        </Button>
      }
    >
      You already have {client.clientName} ({client.clientContactNumber}).
    </Alert>
  );
}

// Chooses a client, or takes the name and number of a new one
function ClientFields({ clients }) {
  const { values } = useFormikContext();
  const isNew = values.clientId === NEW_CLIENT;
  const sameClient = isNew && findSameClient(clients, values);

  return (
    <>
      <SelectField
        id="client"
        label="Client"
        name="clientId"
        options={[{ value: NEW_CLIENT, label: "Add a new client" }, ...toClientOptions(clients)]}
      />
      {isNew && (
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <TextFieldWrapper id="clientName" label="Client's name" name="clientName" />
          <TextFieldWrapper
            id="clientContactNumber"
            label="Client's phone"
            name="clientContactNumber"
            inputProps={{ inputMode: "tel" }}
          />
        </Stack>
      )}
      {sameClient && <SameClientWarning client={sameClient} />}
    </>
  );
}

export default ClientFields;
