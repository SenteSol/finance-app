import dayjs from "dayjs";
import {
  countLoans,
  describeCurrencies,
  getCurrencyShares,
  getMonthLabels,
  lateRangeLabel
} from "../../../../views/dashboard/utils";

test("works out the share of each currency", () => {
  expect(getCurrencyShares({ USD: 3000, UGX: 2000, EUR: 1000 })).toEqual([
    ["USD", 50],
    ["UGX", 33],
    ["EUR", 17]
  ]);
});

test("currency shares are zero when nothing was lent", () => {
  expect(getCurrencyShares({ USD: 0, UGX: 0, EUR: 0 })).toEqual([
    ["USD", 0],
    ["UGX", 0],
    ["EUR", 0]
  ]);
});

test("labels the past twelve months, oldest first", () => {
  const labels = getMonthLabels();
  expect(labels).toHaveLength(12);
  expect(labels[11]).toBe(dayjs().subtract(1, "month").format("MMM YYYY"));
});

test("labels how late repayments are", () => {
  expect(lateRangeLabel(1, 30)).toBe("1 to 30 days");
  expect(lateRangeLabel(91, null)).toBe("Over 90 days");
});

test("puts loans and their currencies into words", () => {
  expect(countLoans(1)).toBe("1 loan");
  expect(countLoans(0)).toBe("0 loans");
  expect(describeCurrencies({ USD: 1200, UGX: 0, EUR: 600.4 })).toBe("$1,200 in USD, $600 in EUR");
});
