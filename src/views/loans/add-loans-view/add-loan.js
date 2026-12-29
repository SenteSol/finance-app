import React from "react";
import { Form } from "formik";
import { Grid } from "@material-ui/core";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import SelectField from "../../../components/forms-ui/select-field";
import DateField from "../../../components/forms-ui/date-field";
import FormButtons from "../../../components/forms-ui/form-buttons";
import { useStyles } from "../../../components/forms-ui/formStyles";
import { CURRENCIES } from "../../../constants/currencies";

const AddLoan = ({ clientNames, onClose }) => {
  const classes = useStyles();
  return (
    <Form className={classes.form}>
      <Grid container spacing={2} className={classes.grid}>
        <Grid item xs={12}>
          <SelectField id="client" label="Client" name="client" options={clientNames} />
        </Grid>
        <Grid item xs={12}>
          <DateField id="dateDisbursed" label="Date disbursed" name="dateDisbursed" />
        </Grid>
        <Grid item xs={12}>
          <TextFieldWrapper id="rate" label="Rate" name="rate" />
        </Grid>
        <Grid item xs={2}>
          <SelectField id="currency" label="Currency" name="currency" options={CURRENCIES} />
        </Grid>
        <Grid item xs={10}>
          <TextFieldWrapper id="amount" label="Amount" name="amount" />
        </Grid>
        <Grid item xs={12}>
          <TextFieldWrapper id="comment" label="Comment" name="comment" />
        </Grid>
        <FormButtons onClose={onClose} />
      </Grid>
    </Form>
  );
};

export default AddLoan;
