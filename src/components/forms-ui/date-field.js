import React from "react";
import dayjs from "dayjs";
import TextFieldWrapper from "./TextField";

export const today = () => dayjs().format("YYYY-MM-DD");

function DateField(props) {
  return <TextFieldWrapper type="date" InputLabelProps={{ shrink: true }} inputProps={{ max: today() }} {...props} />;
}

export default DateField;
