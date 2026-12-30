import { client, fakeApi, loan, logIn, token } from "../support/lender";

const pick = (field, option) => {
  cy.contains("label", field).parent().find("[role=combobox]").click();
  cy.contains("[role=option]", option).click();
};

describe("Signing in", () => {
  beforeEach(fakeApi);

  it("explains a refused registration, then creates the account", () => {
    cy.intercept("POST", "**/auth", { statusCode: 400, body: { email: "Email already exists" } }).as("register");
    cy.visit("/register");
    cy.get("#firstName").type("Test");
    cy.get("#lastName").type("User");
    cy.get("#email").type("test@example.com");
    cy.get("#password").type("P@ssw0rd");
    cy.get("#confirmPassword").type("P@ssw0rd");
    cy.contains("button", "Create account").click();
    cy.wait("@register").its("request.body").should("include", { firstName: "Test", email: "test@example.com" });
    cy.contains("Email already exists");
    cy.intercept("POST", "**/auth", { statusCode: 201, body: { token, user: {}, success: true } });
    cy.contains("button", "Create account").click();
    cy.contains("h1", "Today");
  });

  it("says why a login failed", () => {
    cy.intercept("POST", "**/auth/login", { statusCode: 400, body: { error: "Incorrect Password" } });
    cy.visit("/");
    cy.get("#email").type("test@example.com");
    cy.get("#password").type("wrong");
    cy.contains("button", "Log in").click();
    cy.contains("Incorrect Password");
    cy.contains("h1", "Log in");
  });

  it("keeps the lender logged in after a reload, until the session ends", () => {
    logIn();
    cy.reload();
    cy.contains("h1", "Today");
    cy.intercept("GET", "**/finance/summary", { statusCode: 401, body: "Unauthorized" });
    cy.contains("nav a", "Dashboard").click();
    cy.contains("h1", "Log in");
  });
});

describe("Lending", () => {
  beforeEach(() => {
    fakeApi();
    cy.intercept("GET", "**/auth", [{ firstName: "Test" }]);
    logIn();
  });

  it("lends to a new client in one step, with a repayment plan", () => {
    cy.intercept("POST", "**/finance", { statusCode: 201, body: { loan } }).as("addLoan");
    cy.contains("nav a", "Loans").click();
    cy.contains("a", "Add loan").click();
    pick("Client", "Add a new client");
    cy.get("#clientName").type("Newcomer");
    cy.get("#clientContactNumber").type("0777123456");
    cy.contains("label", "Amount").parent().find("input").type("1000");
    cy.contains("label", "Interest rate").parent().find("input").type("10");
    pick("Currency", "USD");
    cy.contains("label", "How many").parent().find("input").type("3");
    cy.contains("button", "Add loan").click();
    cy.wait("@addLoan")
      .its("request.body")
      .should("deep.include", {
        newClient: { clientName: "Newcomer", clientContactNumber: "0777123456" },
        currency: "USD",
        repaymentPlan: { frequency: "monthly", instalments: 3 }
      });
  });

  it("asks for what is missing before it saves a loan", () => {
    cy.intercept("POST", "**/finance", cy.spy().as("addLoan"));
    cy.contains("nav a", "Loans").click();
    cy.contains("a", "Add loan").click();
    cy.contains("button", "Add loan").click();
    cy.get("[aria-invalid=true]").should("have.length.at.least", 2);
    cy.get("@addLoan").should("not.have.been.called");
  });

  it("searches the clients on the server", () => {
    cy.intercept({ pathname: "**/client/manager/email", query: { search: "acme" } }, { items: [client], total: 1 }).as(
      "search"
    );
    cy.contains("nav a", "Clients").click();
    cy.get("input[type=search], input[aria-label='Search clients'], [placeholder='Search clients']")
      .first()
      .type("acme");
    cy.wait("@search");
    cy.contains("Plot 1, Kampala");
  });

  it("explains a payment that the server refuses", () => {
    cy.intercept("POST", "**/payment/loan-1", {
      statusCode: 400,
      body: { message: "You cannot pay more than is owed" }
    });
    cy.contains("button", "Record payment").click();
    cy.contains("button", "Save payment").click();
    cy.contains("You cannot pay more than is owed");
    cy.contains("button", "Save payment");
  });

  it("opens the menu on a phone, and closes it on the next page", () => {
    cy.viewport("iphone-x");
    cy.get("[aria-label='Open menu']").click();
    cy.contains("nav a", "Dashboard").click();
    cy.contains("h1", "Dashboard");
    cy.contains("nav a", "Loans").should("not.exist");
  });
});
