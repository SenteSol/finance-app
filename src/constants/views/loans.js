export const columns = [
  { id: "name", label: "Client", minWidth: 170 },
  { id: "name", label: "Amount", minWidth: 100 },
  { id: "name", label: "Principle", minWidth: 100 },
  { id: "name", label: "Rate", minWidth: 100 },
  { id: "code", label: "Date Disbursed", minWidth: 100 },
  { id: "name", label: "Months", minWidth: 100 },
  { id: "name", label: "Interest Earned", minWidth: 100 },
  { id: "name", label: "Total Owed", minWidth: 100 },
  { id: "name", label: "Comment", minWidth: 100 },
  { id: "name", label: "", minWidth: 100 }
];

export const section = "Loan";
export const pathname = "/loans/add-loan/";

export const CLIENT_REQUIRED = "Client required";
export const AMOUNT_REQUIRED = "Enter an amount greater than zero";
export const RATE_REQUIRED = "Enter a rate, for example 5";
export const DATE_DISBURSED_REQUIRED = "Date required";
export const CURRENCY_REQUIRED = "Currency required";
