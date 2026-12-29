import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import ClientsView from "../../../../views/clients/get-clients-view";
import { instance } from "../../../../config/client";
import { RenderWithRouterMatch } from "../../../test-utils";

const client = { clientId: "client-1", clientName: "Acme", address: "Plot 1", city: "Kampala", country: "Uganda" };

test("lists clients and removes one once confirmed", async () => {
  const items = [client];
  const get = vi.spyOn(instance, "get").mockImplementation(async () => ({ data: { items, total: items.length } }));
  const remove = vi.spyOn(instance, "delete").mockImplementation(async () => items.pop());
  render(
    <RenderWithRouterMatch>
      <ClientsView />
    </RenderWithRouterMatch>
  );
  expect(screen.getByText("Add client")).toBeInTheDocument();
  expect(await screen.findByText("Plot 1, Kampala")).toBeInTheDocument();
  expect(screen.getByLabelText("Go to next page")).toBeInTheDocument();
  expect(get).toHaveBeenCalledWith("client/manager/email", { params: { page: 1, limit: 10, search: "" } });

  fireEvent.mouseDown(screen.getByLabelText("Loans"));
  fireEvent.click(screen.getByRole("option", { name: "With open loans" }));
  await waitFor(() =>
    expect(get).toHaveBeenLastCalledWith("client/manager/email", {
      params: { page: 1, limit: 10, search: "", loans: "open" }
    })
  );

  fireEvent.mouseDown(await screen.findByLabelText("Loans"));
  fireEvent.click(screen.getByRole("option", { name: "All" }));

  fireEvent.click(screen.getByRole("button", { name: "Delete Acme" }));
  fireEvent.click(screen.getByRole("button", { name: "Delete client" }));
  expect(await screen.findByText("No clients yet")).toBeInTheDocument();
  expect(remove).toHaveBeenCalledWith("client/client-1");
});
