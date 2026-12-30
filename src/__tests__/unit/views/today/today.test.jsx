import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import TodayView from "../../../../views/today";
import { instance } from "../../../../config/client";
import store from "../../../../redux/combineStore";
import { logoutUserAction } from "../../../../redux/actions/auth/actions/auth.types";
import { RenderWithRouterMatch } from "../../../test-utils";

const createLoan = (client, overrides = {}) => ({
  loanId: client,
  client,
  amount: "$1,000.00",
  totalOwed: "$1,000.00",
  amountDue: "$250.00",
  daysLate: 0,
  nextDueDate: "2026-01-08",
  clientNumber: "0777123456",
  clientCountry: "Uganda",
  ...overrides
});

const quiet = { late: [], dueToday: [], upcoming: [], toCollect: [], withoutPlan: 0 };

const renderToday = today => {
  const get = vi.spyOn(instance, "get").mockResolvedValue({ data: { ...quiet, ...today } });
  render(
    <RenderWithRouterMatch>
      <TodayView />
    </RenderWithRouterMatch>
  );
  return get;
};

beforeEach(() => store.dispatch(logoutUserAction()));

test("shows who to collect from, and how much", async () => {
  renderToday({
    late: [createLoan("Late Ltd", { daysLate: 3 })],
    dueToday: [createLoan("Acme")],
    upcoming: [createLoan("Soon Ltd", { amountDue: "$0.00" })],
    toCollect: ["$500.00", "UGX 5,000.00"],
    withoutPlan: 2
  });
  expect(await screen.findByText("$500.00 and UGX 5,000.00 to collect")).toBeInTheDocument();
  const late = within(screen.getByRole("region", { name: "Late" }));
  expect(late.getByText("Late Ltd")).toBeInTheDocument();
  expect(late.getByText("3 days late")).toBeInTheDocument();
  const due = within(screen.getByRole("region", { name: "Due today" }));
  expect(due.getByText("$250.00 due, $1,000.00 owed in total")).toBeInTheDocument();
  expect(screen.getByText("Due 2026-01-08, $1,000.00 owed in total")).toBeInTheDocument();
  const reminder = new URL(due.getByRole("link", { name: "Remind" }).href);
  expect(reminder.pathname).toBe("/256777123456");
  expect(reminder.searchParams.get("text")).toMatch(/^Hello Acme, .*\$250\.00 is due today/);
  expect(screen.getByText(/2 open loans have no repayment plan/)).toBeInTheDocument();
});

test("says so when there is nothing to collect", async () => {
  renderToday({});
  expect(await screen.findByText("Nothing to collect today")).toBeInTheDocument();
  expect(screen.queryByText(/no repayment plan/)).toBeNull();
});

test("records the amount due in one step, then refreshes the list", async () => {
  const get = renderToday({ dueToday: [createLoan("Acme")] });
  const post = vi.spyOn(instance, "post").mockRejectedValueOnce({ response: { data: { message: "Try again" } } });
  fireEvent.click(await screen.findByRole("button", { name: "Record payment" }));
  expect(screen.getByLabelText("Amount")).toHaveValue("250");

  fireEvent.click(screen.getByRole("button", { name: "Save payment" }));
  expect(await screen.findByText("Try again")).toBeInTheDocument();

  post.mockResolvedValueOnce({
    data: { newPayment: { amountPaid: "250", amountPending: "$750.00", datePaid: "2026-01-08" } }
  });
  fireEvent.click(screen.getByRole("button", { name: "Save payment" }));
  expect(await screen.findByText("$250.00 is saved. $750.00 is still owed.")).toBeInTheDocument();
  expect(post).toHaveBeenLastCalledWith("payment/Acme", expect.objectContaining({ amount: 250, currency: "USD" }));
  expect(decodeURIComponent(screen.getByRole("link", { name: "Send receipt" }).href)).toContain(
    "You still owe $750.00"
  );
  expect(get).toHaveBeenCalledTimes(1);

  fireEvent.click(screen.getByRole("button", { name: "Done" }));
  await waitFor(() => expect(get).toHaveBeenCalledTimes(2));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

test("suggests no amount when nothing is due yet", async () => {
  renderToday({ upcoming: [createLoan("Soon Ltd", { amountDue: "$0.00" })] });
  fireEvent.click(await screen.findByRole("button", { name: "Record payment" }));
  expect(screen.getByLabelText("Amount")).toHaveValue("");
});
