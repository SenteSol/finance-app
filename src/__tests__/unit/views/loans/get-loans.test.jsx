import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import GetLoansView from "../../../../views/loans/get-loans-view/get-loans-view";
import { instance } from "../../../../config/client";
import { RenderWithRouterMatch } from "../../../test-utils";

const createLoan = (loanId, client, comment) => ({
  loanId,
  client,
  comment,
  amount: "$1,000.00",
  rate: "10%",
  months: 1,
  dateDisbursed: "2026-01-01",
  dateUpdated: "2026-01-31",
  interestAmount: "$100.00",
  totalOwed: "$1,100.00"
});

test("lists a page of loans", async () => {
  const items = [
    { ...createLoan("1", "Acme", "Generator stock"), dueDate: "2026-02-01", daysLate: 1, amountLate: "$100.00" },
    { ...createLoan("2", "Namuli Tailors", "Sewing machines"), dueDate: "2030-05-06", daysLate: 0 }
  ];
  const get = vi.spyOn(instance, "get").mockResolvedValue({ data: { items, total: 2 } });
  render(
    <RenderWithRouterMatch>
      <GetLoansView />
    </RenderWithRouterMatch>
  );
  expect(screen.getByText("Add loan")).toBeInTheDocument();
  expect(await screen.findByText("Acme")).toBeInTheDocument();
  expect(screen.getByText("Sewing machines")).toBeInTheDocument();
  expect(screen.getByText("1 day late")).toBeInTheDocument();
  expect(screen.getByText("2030-05-06")).toBeInTheDocument();
  expect(screen.getByLabelText("Go to next page")).toBeInTheDocument();
  expect(get).toHaveBeenCalledWith("finance/manager/email", { params: { page: 1, limit: 10, search: "" } });

  fireEvent.mouseDown(screen.getByLabelText("Status"));
  fireEvent.click(screen.getByRole("option", { name: "Late" }));
  await waitFor(() =>
    expect(get).toHaveBeenLastCalledWith("finance/manager/email", {
      params: { page: 1, limit: 10, search: "", status: "late" }
    })
  );
});
