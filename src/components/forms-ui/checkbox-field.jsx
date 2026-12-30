import { useField } from "formik";
import { Checkbox, FormControlLabel } from "@mui/material";

function CheckboxField({ name, label }) {
  const [field] = useField({ name, type: "checkbox" });
  return <FormControlLabel control={<Checkbox {...field} />} label={label} />;
}

export default CheckboxField;
