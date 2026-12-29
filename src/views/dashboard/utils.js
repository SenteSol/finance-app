import dayjs from "dayjs";
import { convertToDollars, currencyOf } from "../../utils/money";
import { borrowerOf, daysToInterest, isOpen, principalOf } from "../../utils/loans";

const MONTHS_SHOWN = 12;
const TOP_CUSTOMERS = 5;
const LATE_RANGES = [
  { label: "1 to 30 days", from: 1, to: 30 },
  { label: "31 to 60 days", from: 31, to: 60 },
  { label: "61 to 90 days", from: 61, to: 90 },
  { label: "Over 90 days", from: 91, to: Infinity }
];

const sum = values => values.reduce((total, value) => total + value, 0);

export const getMostValuedCustomers = loans => {
  const revenue = {};
  loans.forEach(loan => {
    const amount = convertToDollars(loan.interestAmount);
    const id = borrowerOf(loan);
    if (amount > 0) revenue[id] = { id, client: loan.client, amount: (revenue[id]?.amount ?? 0) + amount };
  });
  return Object.values(revenue)
    .sort((a, b) => b.amount - a.amount)
    .slice(0, TOP_CUSTOMERS);
};

export const calculatePopularCurrency = loans => {
  const totals = { USD: 0, UGX: 0, EUR: 0 };
  loans.forEach(({ amount }) => {
    totals[currencyOf(amount)] += convertToDollars(amount);
  });
  const total = sum(Object.values(totals));
  return Object.entries(totals).map(([currency, value]) => [currency, total ? Math.round((value / total) * 100) : 0]);
};

// One total per month, oldest first. A loan earns the same amount in each of
// its completed months, counted from the day it was disbursed.
export const calculateRevenuePerMonth = loans => {
  const revenue = Array(MONTHS_SHOWN).fill(0);
  loans
    .filter(({ months }) => months > 0)
    .forEach(({ interestAmount, months, dateDisbursed }) => {
      const monthlyAmount = Math.round(convertToDollars(interestAmount) / months);
      const start = MONTHS_SHOWN - dayjs().diff(dateDisbursed, "month");
      const end = Math.min(start + months, MONTHS_SHOWN);
      for (let month = Math.max(start, 0); month < end; month++) {
        revenue[month] += monthlyAmount;
      }
    });
  return revenue;
};

export const getMonthLabels = () =>
  Array.from({ length: MONTHS_SHOWN }, (_, i) =>
    dayjs()
      .subtract(MONTHS_SHOWN - i, "month")
      .format("MMM YYYY")
  );

export const revenueByCurrency = loans =>
  ["USD", "UGX", "EUR"].map(currency => ({
    currency,
    revenue: calculateRevenuePerMonth(loans.filter(({ amount }) => currencyOf(amount) === currency))
  }));

export const summariseLoans = loans => {
  const open = loans.filter(isOpen);
  return {
    owed: sum(open.map(({ totalOwed }) => convertToDollars(totalOwed))),
    principal: sum(open.map(loan => convertToDollars(principalOf(loan)))),
    interest: sum(loans.map(({ interestAmount }) => convertToDollars(interestAmount))),
    openLoans: open.length,
    borrowers: new Set(open.map(borrowerOf)).size
  };
};

export const getNextInterest = (loans, limit = 5) =>
  loans
    .filter(loan => isOpen(loan) && parseFloat(loan.rate) > 0)
    .sort((a, b) => daysToInterest(a) - daysToInterest(b))
    .slice(0, limit);

// What is late, in dollars, by how long it has been late
export const summariseLate = loans =>
  LATE_RANGES.map(({ label, from, to }) => ({
    label,
    amount: sum(
      loans
        .filter(({ daysLate }) => daysLate >= from && daysLate <= to)
        .map(({ amountLate }) => convertToDollars(amountLate))
    )
  }));

export const getLateLoans = (loans, limit = 5) =>
  loans
    .filter(({ daysLate }) => daysLate > 0)
    .sort((a, b) => b.daysLate - a.daysLate)
    .slice(0, limit);
