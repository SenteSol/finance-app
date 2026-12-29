import dayjs from "dayjs";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import RepaymentPlanView from "../../../../views/loans/repayment-plan-view";
import GetPaymentsView from "../../../../views/payments/get-payments-view";
import { instance } from "../../../../config/client";
import store from "../../../../redux/combineStore";
import { authActionTypes } from "../../../../redux/actions/auth/actions/auth.types";
import { RenderWithRouterMatch } from "../../../test-utils";

const loan = {
  loanId: "test",
  client: "Acme",
  amount: "$900.00",
  totalOwed: "$660.00",
  pendingPrinciple: "$600.00",
  rate: "10%",
  dateDisbursed: "2026-01-01",
  dateUpdated: "2026-03-02",
  schedule: []
};

const show = (view, data) => {
  vi.spyOn(instance, "get").mockImplementation(async url => ({
    data: url.startsWith("payment") ? { items: [], total: 0 } : data
  }));
  render(<RenderWithRouterMatch>{view}</RenderWithRouterMatch>);
};

const pick = (label, option) => {
  fireEvent.mouseDown(screen.getByLabelText(label));
  fireEvent.click(screen.getByRole("option", { name: option }));
};

// Without a session the page redirects to the login
beforeEach(() => store.dispatch({ type: authActionTypes.LOGIN_USER, payload: {} }));

test("sets a plan on what is left, starting today", async () => {
  const put = vi.spyOn(instance, "put").mockResolvedValue({ data: { message: loan } });
  show(<RepaymentPlanView />, loan);
  expect(await screen.findByText("Repayment plan for Acme")).toBeInTheDocument();
  pick("Repayments", "Weekly");
  fireEvent.change(screen.getByLabelText("How many"), { target: { value: "6" } });
  fireEvent.click(screen.getByRole("button", { name: "Save plan" }));
  await waitFor(() =>
    expect(put).toHaveBeenCalledWith("finance/test", {
      repaymentPlan: { frequency: "weekly", instalments: 6, startDate: dayjs().format("YYYY-MM-DD") }
    })
  );
});

test("can count a plan from the day the loan was given", async () => {
  const put = vi.spyOn(instance, "put").mockResolvedValue({ data: { message: loan } });
  show(<RepaymentPlanView />, loan);
  await screen.findByText("Repayment plan for Acme");
  pick("Repayments", "Monthly (every 30 days)");
  fireEvent.change(screen.getByLabelText("How many"), { target: { value: "3" } });
  pick("Starting from", "The day the loan was given (2026-01-01)");
  fireEvent.click(screen.getByRole("button", { name: "Save plan" }));
  await waitFor(() => expect(put.mock.calls[0]?.[1].repaymentPlan.startDate).toBe("2026-01-01"));
});

test("asks for both how often and how many", async () => {
  const put = vi.spyOn(instance, "put");
  show(<RepaymentPlanView />, loan);
  await screen.findByText("Repayment plan for Acme");
  fireEvent.click(screen.getByRole("button", { name: "Save plan" }));
  expect(await screen.findByText("Choose how often")).toBeInTheDocument();
  expect(screen.getByText("Enter a whole number from 1 to 520")).toBeInTheDocument();
  expect(put).not.toHaveBeenCalled();
});

test("shows the schedule and what is late next to the payments", async () => {
  show(<GetPaymentsView />, {
    ...loan,
    repaymentPlan: { frequency: "monthly", instalments: 2 },
    dueDate: "2026-03-02",
    daysLate: 5,
    amountLate: "$360.00",
    schedule: [
      { number: 1, dueDate: "2026-01-31", principal: "$300.00", interest: "$90.00", total: "$390.00", status: "paid" },
      { number: 2, dueDate: "2026-03-02", principal: "$300.00", interest: "$60.00", total: "$360.00", status: "late" }
    ]
  });
  expect(await screen.findByText("$360.00 is 5 days late")).toBeInTheDocument();
  expect(screen.getByText("Paid", { selector: "span" })).toBeInTheDocument();
  expect(screen.getByText("Late")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Change plan" })).toHaveAttribute("href", "/loans/repayment-plan/test");
});

test("offers to set a plan on an open loan without one", async () => {
  show(<GetPaymentsView />, loan);
  expect(await screen.findByRole("link", { name: "Set repayment plan" })).toBeInTheDocument();
});
