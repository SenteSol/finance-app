import TextFieldWrapper from "./TextField";
import { today } from "../../lib/dates/dates";

function DateField(props) {
  return <TextFieldWrapper type="date" InputLabelProps={{ shrink: true }} inputProps={{ max: today() }} {...props} />;
}

export default DateField;
