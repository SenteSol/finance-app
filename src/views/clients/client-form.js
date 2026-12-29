import React from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import TextFieldWrapper from "../../components/forms-ui/TextField";
import FormPanel from "../../components/forms-ui/form-panel";
import {
  ADDRESS_REQUIRED,
  CITY_REQUIRED,
  COUNTRY_REQUIRED,
  CLIENT_EMAIL_REQUIRED,
  CLIENT_NUMBER_REQUIRED,
  CLIENT_NAME_REQUIRED
} from "../../constants/views/clients";

const FIELDS = [
  { name: "clientName", id: "client", label: "Name", required: CLIENT_NAME_REQUIRED },
  { name: "clientContactEmail", id: "email", label: "Email", required: CLIENT_EMAIL_REQUIRED },
  { name: "clientContactNumber", id: "contact", label: "Phone", required: CLIENT_NUMBER_REQUIRED },
  { name: "address", id: "address", label: "Address", required: ADDRESS_REQUIRED },
  { name: "city", id: "city", label: "City", required: CITY_REQUIRED },
  { name: "country", id: "country", label: "Country", required: COUNTRY_REQUIRED }
];

const mapFields = getValue => Object.fromEntries(FIELDS.map(field => [field.name, getValue(field)]));

const validationSchema = Yup.object(mapFields(({ required }) => Yup.string().required(required)));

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
