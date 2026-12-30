import { Formik } from "formik";
import * as Yup from "yup";
import TextFieldWrapper from "../../components/forms-ui/TextField";
import FormPanel from "../../components/forms-ui/form-panel";
import { CLIENT_NAME_REQUIRED, CLIENT_NUMBER_REQUIRED } from "../../constants/views/clients";

// A name and number are enough to start with
const FIELDS = [
  { name: "clientName", id: "client", label: "Name", required: CLIENT_NAME_REQUIRED },
  { name: "clientContactNumber", id: "contact", label: "Phone", required: CLIENT_NUMBER_REQUIRED },
  { name: "clientContactEmail", id: "email", label: "Email (optional)" },
  { name: "address", id: "address", label: "Address (optional)" },
  { name: "city", id: "city", label: "City (optional)" },
  { name: "country", id: "country", label: "Country (optional)" }
];

const mapFields = getValue => Object.fromEntries(FIELDS.map(field => [field.name, getValue(field)]));

const validationSchema = Yup.object(
  mapFields(({ required }) => (required ? Yup.string().required(required) : Yup.string()))
);

function ClientForm({ client = {}, saveLabel, onSubmit, onClose }) {
  return (
    <Formik
      enableReinitialize
      initialValues={mapFields(({ name }) => client[name] ?? "")}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <FormPanel saveLabel={saveLabel} onClose={onClose}>
        {FIELDS.map(({ name, id, label }) => (
          <TextFieldWrapper key={name} id={id} label={label} name={name} />
        ))}
      </FormPanel>
    </Formik>
  );
}

export default ClientForm;
