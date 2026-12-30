import { client, fakeApi, logIn } from "../support/lender";

describe("Main steps", () => {
  beforeEach(() => {
    fakeApi();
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
