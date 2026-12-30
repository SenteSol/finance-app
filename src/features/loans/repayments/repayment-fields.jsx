import { Stack } from "@mui/material";
import SelectField from "../../../components/forms-ui/select-field";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import { FREQUENCIES } from "./constants";

function RepaymentFields({ label }) {
  return (
    <Stack direction="row" spacing={2}>
      <SelectField id="frequency" label={label} name="frequency" options={FREQUENCIES} />
      <TextFieldWrapper id="instalments" label="How many" name="instalments" inputProps={{ inputMode: "numeric" }} />
    </Stack>
  );
}

export default RepaymentFields;
