import dayjs from "dayjs";

const MONTHS_SHOWN = 12;

export const getMonthLabels = () =>
  Array.from({ length: MONTHS_SHOWN }, (_, i) =>
    dayjs()
      .subtract(MONTHS_SHOWN - i, "month")
      .format("MMM YYYY")
  );

// The share of the money lent that is in each currency, as whole percentages
export const getCurrencyShares = lent => {
  const total = Object.values(lent).reduce((sum, amount) => sum + amount, 0);
  return Object.entries(lent).map(([currency, amount]) => [currency, total ? Math.round((amount / total) * 100) : 0]);
};

export const lateRangeLabel = (from, to) => (to ? `${from} to ${to} days` : `Over ${from - 1} days`);
