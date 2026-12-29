import React from "react";
import DateFnsUtils from "@date-io/date-fns";
import { useField } from "formik";
import { KeyboardDatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import { useStyles } from "./formStyles";

const DateField = ({ name, label, id }) => {
  const [{ value }, , { setValue }] = useField(name);
  const classes = useStyles();
  return (
    <MuiPickersUtilsProvider utils={DateFnsUtils}>
      <KeyboardDatePicker
        disableToolbar
        disableFuture
        margin="normal"
        id={id}
        label={label}
        inputVariant="outlined"
        format="MM/dd/yyyy"
        value={value}
        onChange={date => setValue(date)}
        className={classes.datePicker}
        KeyboardButtonProps={{ "aria-label": "change date" }}
      />
    </MuiPickersUtilsProvider>
  );
};

export default DateField;
