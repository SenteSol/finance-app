import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import AddLoanView from ".";
import { RenderWithRouterMatch } from "../../../test/test-utils";
import store from "../../../redux/combineStore";
import { instance } from "../../../lib/api/client";
import { getClientsAction } from "../../../features/clients/redux/client.types";
import { loans } from "../../../test/fixtures/loans";

describe("Add Loans Tests", () => {
  test("Add Loans page should render", async () => {
    vi.spyOn(instance, "get").mockResolvedValue({ data: [{}] });
    const { getByText } = render(
      <RenderWithRouterMatch>
        <AddLoanView />
      </RenderWithRouterMatch>
    );
    expect(await screen.findByText("Cancel")).toBeInTheDocument();
    const datePicker = screen.getByLabelText("Date given");
    const rate = screen.getByLabelText("Interest rate (%)");
    const amount = screen.getByLabelText("Amount");
    const comment = screen.getByLabelText("Comment (optional)");
    fireEvent.change(datePicker, { target: { value: "2021-12-06" } });
    fireEvent.change(rate, { target: { value: loans.rate } });
    fireEvent.change(amount, { target: { value: loans.amount } });
    fireEvent.change(comment, { target: { value: loans.comment } });
    const saveButton = screen.getByRole("button", { name: "Add loan" });
    const closeButton = screen.getByRole("button", { name: "Cancel" });
    fireEvent.click(saveButton);
    fireEvent.click(closeButton);
    await waitFor(() => getByText(/Dashboard/i));
  });

  test("keeps typed values when a currency is picked, and only clears the form once saved", async () => {
    const clients = [
      { clientId: "client-1", clientName: "Test Client", clientContactEmail: "one@example.com" },
      { clientId: "client-2", clientName: "Twin", clientContactEmail: "two@example.com" },
      { clientId: "client-3", clientName: "Twin", clientContactEmail: "three@example.com" }
    ];
    store.dispatch(getClientsAction(clients));
    vi.spyOn(instance, "get").mockResolvedValue({ data: clients });
    const post = vi.spyOn(instance, "post").mockRejectedValueOnce({ response: { data: { message: "Try again" } } });
    render(
      <RenderWithRouterMatch>
        <AddLoanView />
      </RenderWithRouterMatch>
    );
    // A field can't be reached until a menu that was open has closed
    const pick = async (label, option) => {
      fireEvent.mouseDown(await screen.findByRole("combobox", { name: new RegExp(`^${label}`) }));
      fireEvent.click(screen.getByRole("option", { name: option }));
    };
    const amount = await screen.findByLabelText("Amount");
    fireEvent.change(amount, { target: { value: "2500" } });
    fireEvent.change(screen.getByLabelText("Interest rate (%)"), { target: { value: "5" } });
    await pick("Client", "Twin (three@example.com)");
    await pick("Currency", "USD");
    expect(amount).toHaveValue("2500");
    await pick("Repayments", "None");

    fireEvent.click(screen.getByRole("button", { name: "Add loan" }));
    expect(await screen.findByText("Try again")).toBeInTheDocument();
    expect(amount).toHaveValue("2500");
    expect(post).toHaveBeenCalledWith(
      "finance",
      expect.objectContaining({ clientId: "client-3", amount: "2500", rate: "5", currency: "USD" })
    );

    expect(post.mock.calls[0][1]).not.toHaveProperty("repaymentPlan");

    await pick("Repayments", "Weekly");
    fireEvent.click(screen.getByRole("button", { name: "Add loan" }));
    expect(await screen.findByText("Enter a whole number from 1 to 520")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("How many"), { target: { value: "8" } });

    post.mockResolvedValueOnce({ data: {} });
    fireEvent.click(screen.getByRole("button", { name: "Add loan" }));
    await waitFor(() => expect(amount).toHaveValue(""));
    expect(post.mock.lastCall[1].repaymentPlan).toEqual({ frequency: "weekly", instalments: 8 });
  });
});
