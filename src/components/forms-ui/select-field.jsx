import { MenuItem } from "@mui/material";
import TextFieldWrapper from "./TextField";

// Options are either plain values or `{ value, label }`
function SelectField({ options, ...props }) {
  return (
    <TextFieldWrapper select {...props}>
      <MenuItem value="">
        <em>None</em>
      </MenuItem>
      {options.map(option => {
        const { value, label } = option.label ? option : { value: option, label: option };
        return (
          <MenuItem key={value} value={value}>
            {label}
          </MenuItem>
        );
      })}
    </TextFieldWrapper>
  );
}

export default SelectField;
