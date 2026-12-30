import { render, fireEvent, screen, waitFor } from "@testing-library/react";
import AddClientsView from "../../../../views/clients/add-client-view";
import { RenderWithRouterMatch } from "../../../test-utils";
import { client } from "../../../__fixtures__/client";

describe("Add Clients Tests", () => {
  test("It should add a client", async () => {
    const { getByText } = render(
      <RenderWithRouterMatch>
        <AddClientsView />
      </RenderWithRouterMatch>
    );

    expect(getByText("Cancel")).toBeInTheDocument();
    const clientName = screen.getByLabelText("Name");
    const address = screen.getByLabelText("Address (optional)");
    const city = screen.getByLabelText("City (optional)");
    const country = screen.getByLabelText("Country (optional)");
    const email = screen.getByLabelText("Email (optional)");
    const number = screen.getByLabelText("Phone");
    fireEvent.change(clientName, { target: { value: client.name } });
    fireEvent.change(address, { target: { value: client.address } });
    fireEvent.change(city, { target: { value: client.city } });
    fireEvent.change(country, { target: { value: client.country } });
    fireEvent.change(email, { target: { value: client.email } });
    fireEvent.change(number, { target: { value: client.number } });
    const saveButton = screen.getByRole("button", { name: "Add client" });
    const closeButton = screen.getByRole("button", { name: "Cancel" });
    fireEvent.click(saveButton);
    fireEvent.click(closeButton);
    await waitFor(() => getByText(/Dashboard/i));
  });
});
