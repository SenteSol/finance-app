import { Stack } from "@mui/material";
import SelectField from "./select-field";
import TextFieldWrapper from "./TextField";
import { FREQUENCIES } from "../../constants/views/repayments";

function RepaymentFields({ label }) {
  return (
    <Stack direction="row" spacing={2}>
      <SelectField id="frequency" label={label} name="frequency" options={FREQUENCIES} />
      <TextFieldWrapper id="instalments" label="How many" name="instalments" inputProps={{ inputMode: "numeric" }} />
    </Stack>
  );
}

export default RepaymentFields;
