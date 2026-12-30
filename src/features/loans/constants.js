import { CURRENCIES } from "../../lib/money/currencies";

export const columns = [
  { id: "client", label: "Client" },
  { id: "amount", label: "Lent", align: "right" },
  { id: "principal", label: "Principal left", align: "right" },
  { id: "interestAmount", label: "Interest", align: "right" },
  { id: "totalOwed", label: "Owed", align: "right" },
  { id: "nextInterest", label: "Next interest" },
  { id: "dueDate", label: "Due" },
  { id: "actions", label: "", align: "right" }
];

// The most useful columns, for the narrower list on the dashboard
const YEAR_COLUMNS = ["client", "amount", "interestAmount", "totalOwed", "nextInterest", "actions"];
export const yearColumns = columns.filter(({ id }) => YEAR_COLUMNS.includes(id));

export const filters = [
  {
    name: "status",
    label: "Status",
    options: [
      { value: "open", label: "Open" },
      { value: "late", label: "Late" },
      { value: "cleared", label: "Cleared" },
      { value: "written-off", label: "Written off" }
    ]
  },
  { name: "currency", label: "Currency", options: CURRENCIES.map(currency => ({ value: currency, label: currency })) }
];

// Chosen in the client field to add someone along with their loan
export const NEW_CLIENT = "new";

export const CLIENT_REQUIRED = "Choose a client";
export const AMOUNT_REQUIRED = "Enter an amount greater than zero";
export const RATE_REQUIRED = "Enter a rate, for example 5";
export const DATE_DISBURSED_REQUIRED = "Enter the date the loan was given";
export const CURRENCY_REQUIRED = "Choose a currency";
