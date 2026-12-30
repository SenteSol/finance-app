import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import AddLoanView from "../../../../views/loans/add-loans-view";
import { instance } from "../../../../config/client";
import { RenderWithRouterMatch } from "../../../test-utils";

const acme = { clientId: "client-1", clientName: "Acme", clientContactNumber: "+256777123456" };

const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const pickClient = async option => {
  fireEvent.mouseDown(await screen.findByRole("combobox", { name: /^Client/ }));
  fireEvent.click(screen.getByRole("option", { name: option }));
};
const save = () => fireEvent.click(screen.getByRole("button", { name: "Add loan" }));

const renderForm = loanDefaults => {
  vi.spyOn(instance, "get").mockImplementation(async url => ({ data: url === "auth" ? [{ loanDefaults }] : [acme] }));
  const post = vi.spyOn(instance, "post").mockResolvedValue({ data: {} });
  render(
    <RenderWithRouterMatch>
      <AddLoanView />
    </RenderWithRouterMatch>
  );
  return post;
};

test("adds a new client with their loan, on the usual terms", async () => {
  const post = renderForm({ rate: 5, currency: "UGX", frequency: "monthly", instalments: 3 });
  await waitFor(() => expect(screen.getByLabelText("Interest rate (%)")).toHaveValue("5"));
  await pickClient("Add a new client");
  type("Amount", "1000");
  save();
  expect(await screen.findByText("Enter the client's name")).toBeInTheDocument();
  expect(screen.getByText("Enter a phone number")).toBeInTheDocument();

  type("Client's name", "Beta");
  type("Client's phone", "0700000001");
  save();
  await waitFor(() => expect(post).toHaveBeenCalledTimes(1));
  const [url, loan] = post.mock.calls[0];
  expect(url).toBe("finance");
  expect(loan).toMatchObject({
    newClient: { clientName: "Beta", clientContactNumber: "0700000001" },
    amount: "1000",
    rate: 5,
    currency: "UGX",
    repaymentPlan: { frequency: "monthly", instalments: 3 }
  });
  expect(loan).not.toHaveProperty("clientId");
  expect(loan).not.toHaveProperty("isUsual");
});

test("offers the client who already has that number", async () => {
  const post = renderForm({ rate: 5, currency: "UGX" });
  await pickClient("Add a new client");
  type("Client's name", "Acme Traders");
  type("Client's phone", "0777123456");
  fireEvent.click(await screen.findByRole("button", { name: "Use this client" }));
  await waitFor(() => expect(screen.queryByLabelText("Client's name")).toBeNull());
  type("Amount", "1000");
  save();
  await waitFor(() => expect(post).toHaveBeenCalledTimes(1));
  expect(post.mock.calls[0][1]).toMatchObject({ clientId: "client-1" });
  expect(post.mock.calls[0][1]).not.toHaveProperty("newClient");
  expect(post.mock.calls[0][1]).not.toHaveProperty("repaymentPlan");
});

test("remembers the terms when asked to", async () => {
  renderForm({ rate: 5, currency: "UGX" });
  const terms = { rate: "7", currency: "UGX" };
  const put = vi.spyOn(instance, "put").mockResolvedValue({ data: { loanDefaults: { ...terms, rate: 7 } } });
  await pickClient("Acme");
  type("Amount", "1000");
  type("Interest rate (%)", "7");
  fireEvent.click(screen.getByRole("checkbox"));
  save();
  await waitFor(() => expect(screen.getByLabelText("Amount")).toHaveValue(""));
  expect(put).toHaveBeenCalledExactlyOnceWith("auth/loan-defaults", terms);
  expect(screen.getByLabelText("Interest rate (%)")).toHaveValue("7");
  expect(screen.getByRole("checkbox")).not.toBeChecked();
});
