import { parseAmount } from "../../lib/money/money";
import { lateLabel } from "../loans/loan-status/loan-status";
import { today } from "../../lib/dates/dates";

const UGANDA_CODE = "256";
const LOCAL_NUMBER = /^0?([1-9]\d{8})$/;

// The number as WhatsApp needs it, with a country code. Numbers saved without
// one are taken as Ugandan, unless the client lives somewhere else.
export const toWhatsAppNumber = (number = "", country = "") => {
  const digits = number.replace(/\D/g, "");
  if (number.trim().startsWith("+")) return digits;
  if (digits.startsWith("00")) return digits.slice(2);
  const [, local] = digits.match(LOCAL_NUMBER) ?? [];
  if (local) return /^(uganda)?$/i.test(country.trim()) ? UGANDA_CODE + local : "";
  return digits.length > 10 ? digits : "";
};

// Without a number, WhatsApp asks who to send the message to
export const whatsAppUrl = (number, text) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

const describeDue = ({ daysLate, amountDue, nextDueDate }) => {
  if (daysLate > 0) return `your payment of ${amountDue} is ${lateLabel({ daysLate })}`;
  if (parseAmount(amountDue) > 0) return `your payment of ${amountDue} is due today`;
  return `your next payment is due on ${nextDueDate}`;
};

export const reminderText = loan =>
  `Hello ${loan.client}, a reminder that ${describeDue(loan)}. ` + `You owe ${loan.totalOwed} in total. Thank you.`;

export const receiptText = ({ client }, { paid, datePaid, amountPending }) => {
  const when = datePaid === today() ? "today" : `on ${datePaid}`;
  const balance = parseAmount(amountPending) > 0 ? `You still owe ${amountPending}.` : "Your loan is now fully paid.";
  return `Hello ${client}, we received your payment of ${paid} ${when}. ${balance} Thank you.`;
};
