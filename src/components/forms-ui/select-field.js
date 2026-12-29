import React from "react";
import { MenuItem } from "@material-ui/core";
import TextFieldWrapper from "./TextField";

function SelectField({ options, ...props }) {
  return (
    <TextFieldWrapper select {...props}>
      <MenuItem value="">
        <em>None</em>
      </MenuItem>
      {options.map(option => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      ))}
    </TextFieldWrapper>
  );
}

export default SelectField;
