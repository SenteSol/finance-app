// Fixed rates, used only to compare and add up loans in different currencies
const UGX_PER_USD = 3500;
const USD_PER_EUR = 1.2;

export const currencyOf = amount => {
  if (amount.includes("UGX")) return "UGX";
  return amount.includes("$") ? "USD" : "EUR";
};

export const parseAmount = amount => parseFloat(amount.replace(/[^\d.-]/g, "")) || 0;

export const convertToDollars = amount => {
  const value = parseAmount(amount);
  const currency = currencyOf(amount);
  if (currency === "UGX") return value / UGX_PER_USD;
  return currency === "EUR" ? value * USD_PER_EUR : value;
};

export const formatMoney = (value, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);

// Payments are stored as plain numbers, without their currency
export const formatPayment = (value, currency) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 2 }).format(value);
