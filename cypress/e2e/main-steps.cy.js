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

const logIn = () => {
  cy.visit("/");
  cy.get("#email").type("test@example.com");
  cy.get("#password").type("password");
  cy.contains("button", "Log in").click();
  cy.contains("h1", "Dashboard");
};

describe("Main steps", () => {
  beforeEach(() => {
    cy.intercept("POST", "**/auth/login", { token });
    cy.intercept("GET", "**/client/manager/email", [client]);
    cy.intercept("GET", "**/finance/manager/email", [loan]);
    // Lists ask for one page at a time, unlike the dashboard and the forms
    cy.intercept({ pathname: "**/client/manager/email", query: { page: "1" } }, { items: [client], total: 1 });
    cy.intercept({ pathname: "**/finance/manager/email", query: { page: "1" } }, { items: [loan], total: 1 });
    logIn();
  });

  it("shows what is owed and lists clients and loans", () => {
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
        cy.contains("h1", "Dashboard");
        cy.get(`[aria-label='${label}']`).should("not.exist");
      });
  });

  it("logs out", () => {
    cy.contains("Log out").click();
    cy.contains("h1", "Log in");
  });
});
