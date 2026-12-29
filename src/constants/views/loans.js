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

export const CLIENT_REQUIRED = "Choose a client";
export const AMOUNT_REQUIRED = "Enter an amount greater than zero";
export const RATE_REQUIRED = "Enter a rate, for example 5";
export const DATE_DISBURSED_REQUIRED = "Enter the date the loan was given";
export const CURRENCY_REQUIRED = "Choose a currency";
