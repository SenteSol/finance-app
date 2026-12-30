import { Stack } from "@mui/material";
import DateField from "../../../components/forms-ui/date-field";
import SelectField from "../../../components/forms-ui/select-field";
import TextFieldWrapper from "../../../components/forms-ui/TextField";
import { CURRENCIES } from "../../../lib/money/currencies";

function LoanTermsFields() {
  return (
    <>
      <Stack direction="row" spacing={2}>
        <SelectField id="currency" label="Currency" name="currency" options={CURRENCIES} sx={{ maxWidth: 150 }} />
        <TextFieldWrapper id="amount" label="Amount" name="amount" inputProps={{ inputMode: "decimal" }} />
      </Stack>
      <TextFieldWrapper
        id="rate"
        label="Interest rate (%)"
        name="rate"
        helperText="Charged every 30 days on the principal left"
        inputProps={{ inputMode: "decimal" }}
      />
      <DateField id="dateDisbursed" label="Date given" name="dateDisbursed" />
    </>
  );
}

export default LoanTermsFields;
