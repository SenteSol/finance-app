import dayjs from "dayjs";
import { daysToInterest, isOpen, nextInterest } from "../../../utils/loans";
import { getNextInterest, summariseLoans } from "../../../views/dashboard/utils";

const createLoan = (overrides = {}) => ({
  loanId: "loan-1",
  client: "Acme",
  amount: "$1,000.00",
  pendingPrinciple: "$500.00",
  interestAmount: "$100.00",
  totalOwed: "$500.00",
  rate: "10%",
  dateUpdated: dayjs().subtract(10, "day").format("YYYY-MM-DD"),
  ...overrides
});

test("counts down to the next interest charge", () => {
  expect(daysToInterest(createLoan())).toBe(20);
  expect(daysToInterest(createLoan({ dateUpdated: "2020-01-01" }))).toBe(0);
});

test("works out the next charge from the principal left", () => {
  expect(nextInterest(createLoan())).toBe("$50");
});

test("a paid loan is not open", () => {
  expect(isOpen(createLoan())).toBe(true);
  expect(isOpen(createLoan({ totalOwed: "$0.00" }))).toBe(false);
  expect(isOpen(createLoan({ dateCleared: "2026-01-01" }))).toBe(false);
});

test("summarises open loans in dollars and keeps interest from cleared ones", () => {
  const loans = [
    createLoan(),
    createLoan({ amount: "UGX 3,500,000.00", pendingPrinciple: "UGX 3,500,000.00", totalOwed: "UGX 7,000,000.00" }),
    createLoan({ dateCleared: "2026-01-01" })
  ];
  expect(summariseLoans(loans)).toEqual({ owed: 2500, principal: 1500, interest: 300, openLoans: 2, borrowers: 1 });
});

test("lists the soonest charges first, leaving out interest-free loans", () => {
  const later = createLoan({ loanId: "later", dateUpdated: dayjs().format("YYYY-MM-DD") });
  const free = createLoan({ loanId: "free", rate: "0%" });
  expect(getNextInterest([later, free, createLoan()]).map(({ loanId }) => loanId)).toEqual(["loan-1", "later"]);
});
