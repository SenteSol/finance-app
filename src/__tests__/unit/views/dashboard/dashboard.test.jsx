import { render, screen, within } from "@testing-library/react";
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
