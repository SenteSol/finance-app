import dayjs from "dayjs";
import { currencyOf, formatMoney, parseAmount } from "../../../lib/money/money";

// The API charges interest every 30 days, counted from `dateUpdated`
const PERIOD_DAYS = 30;

const isClosed = loan => Boolean(loan.dateCleared || loan.dateWrittenOff);

export const isOpen = loan => !isClosed(loan) && parseAmount(loan.totalOwed) > 0;

// Loans that were settled for less or written off still have a balance
export const canReopen = loan => isClosed(loan) && parseAmount(loan.totalOwed) > 0;

export const describeBalance = loan => {
  const { totalOwed, amount, dateWrittenOff, dateCleared } = loan;
  if (dateWrittenOff) return `Written off on ${dateWrittenOff}, with ${totalOwed} not paid`;
  if (canReopen(loan)) return `Settled on ${dateCleared}, with ${totalOwed} not collected`;
  return `${totalOwed} still owed of ${amount} lent`;
};

export const principalOf = loan => loan.pendingPrinciple || loan.amount;

export const daysToInterest = loan =>
  Math.max(0, PERIOD_DAYS - dayjs().startOf("day").diff(dayjs(loan.dateUpdated), "day"));

export const nextInterest = loan =>
  formatMoney((parseAmount(principalOf(loan)) * parseFloat(loan.rate)) / 100, currencyOf(loan.amount));

export const lateLabel = ({ daysLate }) => `${daysLate} ${daysLate === 1 ? "day" : "days"} late`;
