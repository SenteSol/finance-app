import { fireEvent, render, screen } from "@testing-library/react";
import ClientsView from "../../../../views/clients/get-clients-view";
import { instance } from "../../../../config/client";
import { client } from "../../../__fixtures__/client";
import { RenderWithRouterMatch } from "../../../test-utils";

describe("Get clients Tests", () => {
  test("lists the clients from the API", async () => {
    vi.spyOn(instance, "get").mockResolvedValue({ data: [client] });
    render(
      <RenderWithRouterMatch>
        <ClientsView />
      </RenderWithRouterMatch>
    );

    expect(screen.getByText("Add client")).toBeInTheDocument();
    expect(await screen.findByText("Uganda")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Search clients"), { target: { value: client.country } });
    expect(screen.getByText("Uganda")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Search clients"), { target: { value: "someone else" } });
    expect(screen.queryByText("Uganda")).toBeNull();
  });
});
