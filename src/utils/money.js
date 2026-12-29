export const currencyOf = amount => {
  if (amount.includes("UGX")) return "UGX";
  return amount.includes("$") ? "USD" : "EUR";
};

export const parseAmount = amount => parseFloat(amount.replace(/[^\d.-]/g, "")) || 0;

export const formatMoney = (value, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);

// Payments are stored as plain numbers, without their currency
export const formatPayment = (value, currency) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, minimumFractionDigits: 2 }).format(value);
