import dayjs from "dayjs";

const MONTHS_SHOWN = 12;
const TOP_CUSTOMERS = 5;

// Fixed rates, used only to compare loans in different currencies
const UGX_PER_USD = 3500;
const USD_PER_EUR = 1.2;

const currencyOf = amount => {
  if (amount.includes("UGX")) return "UGX";
  return amount.includes("$") ? "USD" : "EUR";
};

const convertToDollars = amount => {
  const value = parseFloat(amount.replace(/[^\d.-]/g, ""));
  const currency = currencyOf(amount);
  if (currency === "UGX") return value / UGX_PER_USD;
  return currency === "EUR" ? value * USD_PER_EUR : value;
};

export const getMostValuedCustomers = loans => {
  const revenue = {};
  loans.forEach(({ client, interestAmount }) => {
    const amount = convertToDollars(interestAmount);
    if (amount > 0) revenue[client] = (revenue[client] ?? 0) + amount;
  });
  return Object.fromEntries(
    Object.entries(revenue)
      .sort(([, a], [, b]) => b - a)
      .slice(0, TOP_CUSTOMERS)
  );
};

export const calculatePopularCurrency = loans => {
  const totals = { USD: 0, UGX: 0, EUR: 0 };
  loans.forEach(({ amount }) => {
    totals[currencyOf(amount)] += convertToDollars(amount);
  });
  const total = totals.USD + totals.UGX + totals.EUR;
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
