import { fireEvent, render, screen } from "@testing-library/react";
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

test("lists loans and searches them by client or comment", async () => {
  const loans = [createLoan("1", "Acme", "Generator stock"), createLoan("2", "Namuli Tailors", "Sewing machines")];
  vi.spyOn(instance, "get").mockResolvedValue({ data: loans });
  render(
    <RenderWithRouterMatch>
      <GetLoansView />
    </RenderWithRouterMatch>
  );
  expect(screen.getByText("Add loan")).toBeInTheDocument();
  expect(await screen.findByText("Acme")).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText("Search loans"), { target: { value: "sewing" } });
  expect(screen.getByText("Namuli Tailors")).toBeInTheDocument();
  expect(screen.queryByText("Acme")).toBeNull();
});
