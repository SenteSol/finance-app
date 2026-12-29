import React from "react";
import { Form, Formik } from "formik";
import * as Yup from "yup";
import { Grid } from "@material-ui/core";
import TextFieldWrapper from "../../components/forms-ui/TextField";
import FormButtons from "../../components/forms-ui/form-buttons";
import { useStyles } from "../../components/forms-ui/formStyles";
import {
  ADDRESS_REQUIRED,
  CITY_REQUIRED,
  COUNTRY_REQUIRED,
  CLIENT_EMAIL_REQUIRED,
  CLIENT_NUMBER_REQUIRED,
  CLIENT_NAME_REQUIRED
} from "../../constants/views/clients";

const FIELDS = [
  { name: "clientName", id: "client", label: "Client", required: CLIENT_NAME_REQUIRED },
  { name: "address", id: "address", label: "Address", required: ADDRESS_REQUIRED },
  { name: "city", id: "city", label: "City", required: CITY_REQUIRED },
  { name: "country", id: "country", label: "Country", required: COUNTRY_REQUIRED },
  { name: "clientContactEmail", id: "email", label: "Email Address", required: CLIENT_EMAIL_REQUIRED },
  { name: "clientContactNumber", id: "contact", label: "Tel No", required: CLIENT_NUMBER_REQUIRED }
];

const mapFields = getValue => Object.fromEntries(FIELDS.map(field => [field.name, getValue(field)]));

const validationSchema = Yup.object(mapFields(({ required }) => Yup.string().required(required)));

const ClientForm = ({ client = {}, onSubmit, onClose }) => {
  const classes = useStyles();
  return (
    <Formik
      enableReinitialize
      initialValues={mapFields(({ name }) => client[name] ?? "")}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      <Form className={classes.form}>
        <Grid container spacing={2} className={classes.grid}>
          {FIELDS.map(({ name, id, label }) => (
            <Grid item xs={12} className={classes.grid} key={name}>
              <TextFieldWrapper id={id} label={label} name={name} />
            </Grid>
          ))}
          <FormButtons onClose={onClose} />
        </Grid>
      </Form>
    </Formik>
  );
};

export default ClientForm;
