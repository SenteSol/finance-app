import dayjs from "dayjs";
import { formatMoney } from "../../lib/money/money";

const MONTHS_SHOWN = 12;

export const sum = values => values.reduce((total, value) => total + value, 0);

export const getMonthLabels = () =>
  Array.from({ length: MONTHS_SHOWN }, (_, i) =>
    dayjs()
      .subtract(MONTHS_SHOWN - i, "month")
      .format("MMM YYYY")
  );

// The share of the money lent that is in each currency, as whole percentages
export const getCurrencyShares = lent => {
  const total = sum(Object.values(lent));
  return Object.entries(lent).map(([currency, amount]) => [currency, total ? Math.round((amount / total) * 100) : 0]);
};

export const lateRangeLabel = (from, to) => (to ? `${from} to ${to} days` : `Over ${from - 1} days`);

export const countLoans = loans => `${loans} ${loans === 1 ? "loan" : "loans"}`;

// How much of the money lent was in each currency, in words
export const describeCurrencies = lent =>
  Object.entries(lent)
    .filter(([, amount]) => amount > 0)
    .map(([currency, amount]) => `${formatMoney(amount)} in ${currency}`)
    .join(", ");
