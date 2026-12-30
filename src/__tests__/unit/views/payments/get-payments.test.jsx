import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import GetPaymentsView from "../../../../views/payments/get-payments-view/get-payments-view";
import { instance } from "../../../../config/client";
import store from "../../../../redux/combineStore";
import { loginUserAction } from "../../../../redux/actions/auth/actions/auth.types";
import { RenderWithRouterMatch } from "../../../test-utils";

const loan = { loanId: "loan-1", client: "Acme", amount: "$1,000.00", totalOwed: "$600.00", amountDue: "$0.00" };

const renderPayments = overrides => {
  const get = vi.spyOn(instance, "get").mockImplementation(async url => ({
    data: url.startsWith("finance") ? { ...loan, ...overrides } : { items: [], total: 0 }
  }));
  render(
    <RenderWithRouterMatch path="/loan-1">
      <GetPaymentsView />
    </RenderWithRouterMatch>
  );
  return get;
};

// Visitors who are not logged in are sent away from the page
beforeEach(() => store.dispatch(loginUserAction({ firstName: "Test" })));

test("records a payment, then refreshes the loan and its payments", async () => {
  const get = renderPayments();
  vi.spyOn(instance, "post").mockResolvedValue({ data: { newPayment: { amountPaid: "600", amountPending: "$0.00" } } });
  fireEvent.click(await screen.findByRole("button", { name: "Record payment" }));
  fireEvent.change(screen.getByLabelText("Amount"), { target: { value: "600" } });
  fireEvent.click(screen.getByRole("button", { name: "Save payment" }));
  expect(await screen.findByText("$600.00 is saved. This loan is now paid off.")).toBeInTheDocument();
  get.mockClear();
  fireEvent.click(screen.getByRole("button", { name: "Done" }));
  await waitFor(() =>
    expect(get.mock.calls.map(([url]) => url).sort()).toEqual(["finance/loan-1", "payment/loans/loan-1"])
  );
});

test("takes no payments on a loan that is paid off", async () => {
  renderPayments({ totalOwed: "$0.00" });
  expect(await screen.findByText("Payments from Acme")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Record payment" })).toBeNull();
});
