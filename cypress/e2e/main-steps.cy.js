// The API is faked, so these only need the app itself: run `npm start` first
const encode = value => btoa(JSON.stringify(value));
const token = [encode({ alg: "HS256" }), encode({ firstName: "Test", lastName: "User", exp: 4e9 }), "x"].join(".");

const client = {
  clientId: "client-1",
  clientName: "Acme",
  clientContactEmail: "info@example.com",
  clientContactNumber: "+256777777777",
  address: "Plot 1",
  city: "Kampala",
  country: "Uganda"
};

const loan = {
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

const logIn = () => {
  cy.visit("/");
  cy.get("#email").type("test@example.com");
  cy.get("#password").type("password");
  cy.contains("button", "Log in").click();
  cy.contains("h1", "Today");
};

describe("Main steps", () => {
  beforeEach(() => {
    cy.intercept("POST", "**/auth/login", { token });
    cy.intercept("GET", "**/client/manager/email", [client]);
    cy.intercept("GET", "**/finance/summary", summary);
    cy.intercept("GET", "**/finance/today", today);
    // Lists ask for one page at a time, unlike the forms
    cy.intercept({ pathname: "**/client/manager/email", query: { page: "1" } }, { items: [client], total: 1 });
    cy.intercept({ pathname: "**/finance/manager/email", query: { page: "1" } }, { items: [loan], total: 1 });
    logIn();
  });

  it("records a payment that is due today", () => {
    const newPayment = { amountPaid: "400", amountPending: "$800.00" };
    cy.intercept("POST", "**/payment/loan-1", { statusCode: 201, body: { newPayment } }).as("pay");
    cy.contains("button", "Record payment").click();
    cy.contains("button", "Save payment").click();
    cy.wait("@pay").its("request.body").should("include", { amount: 400, currency: "USD" });
    cy.contains("$800.00 is still owed");
  });

  it("shows what is owed and lists clients and loans", () => {
    cy.contains("nav a", "Dashboard").click();
    cy.contains("Owed to you").parent().contains("$1,200");
    cy.contains("nav a", "Clients").click();
    cy.contains("Plot 1, Kampala");
    cy.contains("nav a", "Loans").click();
    cy.contains("10% for 2 months");
  });

  it("adds a client", () => {
    cy.intercept("POST", "**/client", { statusCode: 201, body: client }).as("addClient");
    cy.visit("/clients/add-client");
    cy.get("#client").type(client.clientName);
    cy.get("#email").type(client.clientContactEmail);
    cy.get("#contact").type(client.clientContactNumber);
    cy.get("#address").type(client.address);
    cy.get("#city").type(client.city);
    cy.get("#country").type(client.country);
    cy.get("#save").click();
    cy.wait("@addClient").its("request.body").should("include", { clientName: "Acme", city: "Kampala" });
  });

  it("remembers dark mode", () => {
    cy.get("[aria-label^='Switch to']")
      .invoke("attr", "aria-label")
      .then(label => {
        cy.get(`[aria-label='${label}']`).click();
        cy.reload();
        cy.contains("h1", "Today");
        cy.get(`[aria-label='${label}']`).should("not.exist");
      });
  });

  it("logs out", () => {
    cy.contains("Log out").click();
    cy.contains("h1", "Log in");
  });
});
