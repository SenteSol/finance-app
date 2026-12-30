import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import EditLoanView from "../../../../views/loans/edit-loan-view";
import GetPaymentsView from "../../../../views/payments/get-payments-view";
import { instance } from "../../../../config/client";
import store from "../../../../redux/combineStore";
import { loginUserAction } from "../../../../redux/actions/auth/actions/auth.types";
import { RenderWithRouterMatch } from "../../../test-utils";

const loan = {
  loanId: "loan-1",
  client: "Acme",
  amount: "$1,000.00",
  totalOwed: "$1,100.00",
  rate: "10%",
  dateDisbursed: "2026-01-01",
  comment: "Stock",
  hasPayments: false
};

const open = (View, overrides) => {
  const get = vi.spyOn(instance, "get").mockImplementation(async url => ({
    data: url.startsWith("finance") ? { ...loan, ...overrides } : { items: [], total: 0 }
  }));
  render(
    <RenderWithRouterMatch path="/loan-1">
      <View />
    </RenderWithRouterMatch>
  );
  return get;
};

const choose = async name => {
  fireEvent.click(await screen.findByRole("button", { name: "Manage loan" }));
  fireEvent.click(screen.getByRole("menuitem", { name }));
};

beforeEach(() => store.dispatch(loginUserAction({ firstName: "Test" })));

describe("Managing a loan", () => {
  test.each([
    ["Close as settled", "Close loan", "settled"],
    ["Write off", "Write off loan", "written-off"]
  ])("%s asks first, then closes the loan", async (item, confirm, reason) => {
    const get = open(GetPaymentsView);
    const post = vi.spyOn(instance, "post").mockResolvedValue({ data: { loan } });
    await choose(item);
    expect(screen.getByText(/The \$1,100\.00 left is no longer expected/)).toBeInTheDocument();
    expect(post).not.toHaveBeenCalled();
    get.mockClear();
    fireEvent.click(screen.getByRole("button", { name: confirm }));
    await waitFor(() => expect(post).toHaveBeenCalledWith("finance/loan-1/close", { reason }));
    await waitFor(() => expect(get).toHaveBeenCalledWith("finance/loan-1"));
  });

  test("a written-off loan can only be reopened or deleted", async () => {
    open(GetPaymentsView, { dateWrittenOff: "2026-05-01" });
    const post = vi.spyOn(instance, "post").mockRejectedValue({ response: { data: { message: "Try again" } } });
    expect(await screen.findByText("Written off on 2026-05-01, with $1,100.00 not paid")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Record payment" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Manage loan" }));
    expect(screen.getAllByRole("menuitem").map(({ textContent }) => textContent)).toEqual(["Edit", "Reopen", "Delete"]);
    fireEvent.click(screen.getByRole("menuitem", { name: "Reopen" }));
    fireEvent.click(screen.getByRole("button", { name: "Reopen loan" }));
    expect(await screen.findByText("Try again")).toBeInTheDocument();
    expect(post).toHaveBeenCalledWith("finance/loan-1/reopen");
  });

  test("deletes a loan after a confirmation", async () => {
    open(GetPaymentsView);
    const remove = vi.spyOn(instance, "delete").mockResolvedValue({});
    await choose("Delete");
    fireEvent.click(screen.getByRole("button", { name: "Delete loan" }));
    await waitFor(() => expect(remove).toHaveBeenCalledWith("finance/loan-1"));
  });
});

describe("Editing a loan", () => {
  const save = () => fireEvent.click(screen.getByRole("button", { name: "Save changes" }));

  test("sends only what changed", async () => {
    open(EditLoanView);
    const put = vi.spyOn(instance, "put").mockResolvedValue({ data: { message: loan } });
    fireEvent.change(await screen.findByLabelText("Interest rate (%)"), { target: { value: "5" } });
    save();
    await waitFor(() => expect(put).toHaveBeenCalledExactlyOnceWith("finance/loan-1", { rate: "5" }));
  });

  test("keeps the terms of a loan with payments", async () => {
    open(EditLoanView, { hasPayments: true });
    const put = vi.spyOn(instance, "put").mockResolvedValue({ data: { message: loan } });
    fireEvent.change(await screen.findByLabelText("Comment (optional)"), { target: { value: "New stock" } });
    expect(screen.queryByLabelText("Amount")).toBeNull();
    save();
    await waitFor(() => expect(put).toHaveBeenCalledExactlyOnceWith("finance/loan-1", { comment: "New stock" }));
  });
});
