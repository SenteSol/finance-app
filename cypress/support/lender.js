// A lender whose API is faked, so the tests only need the app itself
const encode = value => btoa(JSON.stringify(value));
export const token = [encode({ alg: "HS256" }), encode({ firstName: "Test", lastName: "User", exp: 4e9 }), "x"].join(
  "."
);

export const client = {
  clientId: "client-1",
  clientName: "Acme",
  clientContactEmail: "info@example.com",
  clientContactNumber: "+256777777777",
  address: "Plot 1",
  city: "Kampala",
  country: "Uganda"
};

export const loan = {
  loanId: "loan-1",
  client: "Acme",
  amount: "$1,000.00",
  pendingPrinciple: "$1,000.00",
  rate: "10%",
  months: 2,
  dateDisbursed: "2026-01-01",
  dateUpdated: "2026-03-02",
  interestAmount: "$200.00",
  totalOwed: "$1,200.00"
};

const summary = {
  loans: 1,
  openLoans: 1,
  borrowers: 1,
  owed: 1200,
  principal: 1000,
  interest: 200,
  lent: { USD: 1000, UGX: 0, EUR: 0 },
  lentByYear: [{ year: 2026, loans: 1, lent: { USD: 1000, UGX: 0, EUR: 0 } }],
  topClients: [],
  revenue: [],
  nextInterest: [],
  lateLoans: [],
  lateAmounts: []
};

const today = {
  late: [],
  dueToday: [{ ...loan, amountDue: "$400.00", daysLate: 0 }],
  upcoming: [],
  toCollect: ["$400.00"],
  withoutPlan: 0
};

export const logIn = () => {
  cy.visit("/");
  cy.get("#email").type("test@example.com");
  cy.get("#password").type("password");
  cy.contains("button", "Log in").click();
  cy.contains("h1", "Today");
};

export const fakeApi = () => {
  cy.intercept("POST", "**/auth/login", { token });
  cy.intercept("GET", "**/client/manager/email", [client]);
  cy.intercept("GET", "**/finance/summary", summary);
  cy.intercept("GET", "**/finance/today", today);
  // Lists ask for one page at a time, unlike the forms
  cy.intercept({ pathname: "**/client/manager/email", query: { page: "1" } }, { items: [client], total: 1 });
  cy.intercept({ pathname: "**/finance/manager/email", query: { page: "1" } }, { items: [loan], total: 1 });
};
