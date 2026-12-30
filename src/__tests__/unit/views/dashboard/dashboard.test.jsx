import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import DashboardView from "../../../../views/dashboard/dashboardView";
import { instance } from "../../../../config/client";
import store from "../../../../redux/combineStore";
import { logoutUserAction } from "../../../../redux/actions/auth/actions/auth.types";
import { RenderWithRouterMatch } from "../../../test-utils";

const NO_REVENUE = Array(12).fill(0);

const emptySummary = {
  loans: 0,
  openLoans: 0,
  borrowers: 0,
  owed: 0,
  principal: 0,
  interest: 0,
  lent: { USD: 0, UGX: 0, EUR: 0 },
  lentByYear: [],
  topClients: [],
  revenue: ["USD", "UGX", "EUR"].map(currency => ({ currency, revenue: NO_REVENUE })),
  nextInterest: [],
  lateLoans: [],
  lateAmounts: []
};

const loan = {
  loanId: "loan-1",
  client: "Acme",
  amount: "$1,000.00",
  pendingPrinciple: "$500.00",
  totalOwed: "$600.00",
  rate: "10%",
  dateUpdated: "2026-01-01"
};

const renderDashboard = () =>
  render(
    <RenderWithRouterMatch>
      <DashboardView />
    </RenderWithRouterMatch>
  );

const figure = label => within(screen.getByText(label).parentElement).getByRole("definition").textContent;

describe("Dashboard", () => {
  beforeEach(() => store.dispatch(logoutUserAction()));
  afterEach(() => vi.restoreAllMocks());

  test("shows the figures from the summary", async () => {
    const get = vi.spyOn(instance, "get").mockResolvedValue({
      data: {
        ...emptySummary,
        loans: 4,
        openLoans: 3,
        borrowers: 2,
        owed: 1932,
        principal: 1620,
        interest: 412,
        lent: { USD: 3000, UGX: 1000, EUR: 0 },
        topClients: [{ id: "c1", client: "Namuli Tailors", amount: 250 }],
        revenue: [{ currency: "USD", revenue: [...NO_REVENUE.slice(1), 75] }],
        nextInterest: [loan],
        lateLoans: [{ ...loan, client: "Late Ltd", dueDate: "2026-02-01", daysLate: 95, amountLate: "$80.00" }],
        lateAmounts: [
          { from: 1, to: 30, amount: 0 },
          { from: 91, to: null, amount: 80 }
        ]
      }
    });
    renderDashboard();
    expect(await screen.findByText("Owed to you")).toBeInTheDocument();
    expect(get).toHaveBeenCalledExactlyOnceWith("finance/summary");
    expect(figure("Owed to you")).toBe("$1,932");
    expect(figure("Principal left")).toBe("$1,620");
    expect(figure("Interest, all time")).toBe("$412");
    expect(figure("Open loans")).toBe("3");
    expect(figure("Clients borrowing")).toBe("2");
    expect(figure("Over 90 days")).toBe("$80");
    ["$75", "Namuli Tailors", "$250", "Acme", "$50 at 10%", "Late Ltd", "75%"].forEach(text =>
      expect(screen.getByText(text)).toBeInTheDocument()
    );
  });

  test("shows the loans given out in the chosen year", async () => {
    const loanOf = year => ({
      ...loan,
      loanId: `loan-${year}`,
      client: `Client of ${year}`,
      interestAmount: "$0.00",
      dateDisbursed: `${year}-05-01`,
      dateCleared: `${year}-06-01`
    });
    const lentByYear = [
      { year: 2022, loans: 1, lent: { USD: 1000, UGX: 0, EUR: 0 } },
      { year: 2023, loans: 0, lent: { USD: 0, UGX: 0, EUR: 0 } },
      { year: 2024, loans: 2, lent: { USD: 2000, UGX: 500, EUR: 0 } },
      { year: 2025, loans: 0, lent: { USD: 0, UGX: 0, EUR: 0 } }
    ];
    const get = vi.spyOn(instance, "get").mockImplementation(async (url, config) => ({
      data:
        url === "finance/summary"
          ? { ...emptySummary, loans: 3, lentByYear }
          : { items: [loanOf(config.params.year)], total: 1 }
    }));
    renderDashboard();

    // Starts with the latest year that has loans
    expect(await screen.findByText("Client of 2024")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Loans given in 2024" })).toBeInTheDocument();
    expect(screen.getByText("$2,000 in USD, $500 in UGX")).toBeInTheDocument();
    expect(screen.getByText("Lent since 2022")).toBeInTheDocument();
    expect(screen.getByText("$3,500")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /2024/ })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: /2023/ })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: /2022/ }));
    expect(await screen.findByText("Client of 2022")).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText("Client of 2024")).toBeNull());
    expect(screen.getByRole("heading", { name: "Loans given in 2022" })).toBeInTheDocument();
    expect(get).toHaveBeenLastCalledWith("finance/manager/email", {
      params: { page: 1, limit: 10, search: "", year: "2022" }
    });
  });

  test("explains what to do without loans", async () => {
    vi.spyOn(instance, "get").mockResolvedValue({ data: emptySummary });
    renderDashboard();
    expect(await screen.findByText("Nothing to chart yet")).toBeInTheDocument();
  });

  test("does not claim there are no loans when the request fails", async () => {
    vi.spyOn(instance, "get").mockRejectedValue(new Error("Network Error"));
    renderDashboard();
    expect(await screen.findByText(/could not reach the server/i)).toBeInTheDocument();
    expect(screen.queryByText("Nothing to chart yet")).toBeNull();
    expect(screen.queryByTestId("dashboard-placeholder")).toBeNull();
  });
});
