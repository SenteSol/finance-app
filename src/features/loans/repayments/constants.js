import * as Yup from "yup";

export const FREQUENCIES = [
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly (every 30 days)" }
];

export const FREQUENCY_REQUIRED = "Choose how often";
// Ten years of weekly repayments, the most the API accepts
const MAX_INSTALMENTS = 520;
export const INSTALMENTS_REQUIRED = `Enter a whole number from 1 to ${MAX_INSTALMENTS}`;

export const instalmentsSchema = Yup.number()
  .typeError(INSTALMENTS_REQUIRED)
  .integer(INSTALMENTS_REQUIRED)
  .min(1, INSTALMENTS_REQUIRED)
  .max(MAX_INSTALMENTS, INSTALMENTS_REQUIRED)
  .required(INSTALMENTS_REQUIRED);

export const columns = [
  { id: "dueDate", label: "Due" },
  { id: "principal", label: "Principal", align: "right" },
  { id: "interest", label: "Interest", align: "right" },
  { id: "total", label: "To pay", align: "right" },
  { id: "status", label: "Status", align: "right" }
];
