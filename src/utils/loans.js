import dayjs from "dayjs";
import { currencyOf, formatMoney, parseAmount } from "./money";

// The API charges interest every 30 days, counted from `dateUpdated`
const PERIOD_DAYS = 30;

export const isOpen = loan => !loan.dateCleared && parseAmount(loan.totalOwed) > 0;

// Loans that aren't linked to a client only have a name to go by
export const borrowerOf = loan => loan.clientId ?? loan.client;

export const principalOf = loan => loan.pendingPrinciple || loan.amount;

export const daysToInterest = loan =>
  Math.max(0, PERIOD_DAYS - dayjs().startOf("day").diff(dayjs(loan.dateUpdated), "day"));

export const nextInterest = loan =>
  formatMoney((parseAmount(principalOf(loan)) * parseFloat(loan.rate)) / 100, currencyOf(loan.amount));

export const lateLabel = ({ daysLate }) => `${daysLate} ${daysLate === 1 ? "day" : "days"} late`;
