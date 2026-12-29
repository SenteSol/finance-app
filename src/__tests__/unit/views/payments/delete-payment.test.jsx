import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import GetPaymentsView from "../../../../views/payments/get-payments-view";
import { instance } from "../../../../config/client";
import store from "../../../../redux/combineStore";
import { authActionTypes } from "../../../../redux/actions/auth/actions/auth.types";
import { RenderWithRouterMatch } from "../../../test-utils";

const payment = {
  paymentId: "payment-1",
  loanId: "test",
  amountPaid: "400",
  previousPendingAmount: "$1,000.00",
  amountPending: "$600.00",
  datePaid: "2026-01-10"
};
const loan = { loanId: "test", client: "Acme", amount: "$1,000.00", totalOwed: "$600.00" };

const mockApi = () => {
  let deleted = false;
  vi.spyOn(instance, "get").mockImplementation(async url => {
    if (url.startsWith("payment")) return { data: deleted ? { items: [], total: 0 } : { items: [payment], total: 1 } };
    return { data: deleted ? { ...loan, totalOwed: "$1,000.00" } : loan };
  });
  return vi.spyOn(instance, "delete").mockImplementation(async () => {
    deleted = true;
    return { data: "" };
  });
};

const openDialog = async () => {
  render(
    <RenderWithRouterMatch>
      <GetPaymentsView />
    </RenderWithRouterMatch>
  );
  fireEvent.click(await screen.findByRole("button", { name: "Delete payment of $400.00" }));
};

// Without a session the page redirects to the login
beforeEach(() => store.dispatch({ type: authActionTypes.LOGIN_USER, payload: {} }));

test("deletes a payment once confirmed and shows the restored balance", async () => {
  const remove = mockApi();
  await openDialog();
  expect(remove).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Delete payment" }));
  expect(await screen.findByText("No payments yet")).toBeInTheDocument();
  expect(remove).toHaveBeenCalledWith("payment/payment-1");
  expect(await screen.findByText("$1,000.00 still owed of $1,000.00 lent")).toBeInTheDocument();
});

test("keeps the payment and says why when deleting fails", async () => {
  mockApi().mockRejectedValue({ response: { data: { message: "Please try again" } } });
  await openDialog();
  fireEvent.click(screen.getByRole("button", { name: "Delete payment" }));
  expect(await screen.findByText("Please try again")).toBeInTheDocument();
  await waitFor(() => expect(screen.getByText("$400.00")).toBeInTheDocument());
});
