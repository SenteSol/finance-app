export const columns = [
  { id: "datePaid", label: "Date paid" },
  { id: "amountPaid", label: "Paid", align: "right" },
  { id: "previousPendingAmount", label: "Owed before", align: "right" },
  { id: "amountPending", label: "Owed after", align: "right" },
  { id: "comment", label: "Comment" },
  { id: "actions", label: "", align: "right" }
];

export const AMOUNT_REQUIRED = "Enter an amount greater than zero";
export const DATE_PAID_REQUIRED = "Enter the date it was paid";
