import dayjs from "dayjs";
import { daysToInterest, isOpen, nextInterest } from "../../../utils/loans";
import { getLateLoans, getNextInterest, summariseLate, summariseLoans } from "../../../views/dashboard/utils";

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

test("adds up late money in dollars by how late it is, latest loans first", () => {
  const late = (loanId, daysLate, amountLate) => createLoan({ loanId, daysLate, amountLate });
  const loans = [
    late("a", 30, "$10.00"),
    late("b", 31, "UGX 70,000.00"),
    late("c", 90, "$40.00"),
    late("d", 91, "$80.00"),
    late("on time", 0, "$0.00"),
    createLoan({ loanId: "no plan" })
  ];
  expect(summariseLate(loans)).toEqual([
    { label: "1 to 30 days", amount: 10 },
    { label: "31 to 60 days", amount: 20 },
    { label: "61 to 90 days", amount: 40 },
    { label: "Over 90 days", amount: 80 }
  ]);
  expect(getLateLoans(loans).map(({ loanId }) => loanId)).toEqual(["d", "c", "b", "a"]);
});
