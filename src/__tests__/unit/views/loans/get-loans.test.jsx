import { render, screen } from "@testing-library/react";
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
  const items = [createLoan("1", "Acme", "Generator stock"), createLoan("2", "Namuli Tailors", "Sewing machines")];
  const get = vi.spyOn(instance, "get").mockResolvedValue({ data: { items, total: 2 } });
  render(
    <RenderWithRouterMatch>
      <GetLoansView />
    </RenderWithRouterMatch>
  );
  expect(screen.getByText("Add loan")).toBeInTheDocument();
  expect(await screen.findByText("Acme")).toBeInTheDocument();
  expect(screen.getByText("Sewing machines")).toBeInTheDocument();
  expect(screen.getByLabelText("Go to next page")).toBeInTheDocument();
  expect(get).toHaveBeenCalledWith("finance/manager/email", { params: { page: 1, limit: 10, search: "" } });
});
