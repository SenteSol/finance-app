import React from "react";
import { render, screen } from "@testing-library/react";
import ClientsView from "../../../../views/clients/get-clients-view";
import { instance } from "../../../../config/client";
import { client } from "../../../__fixtures__/client";
import { RenderWithRouterMatch } from "../../../test-utils";

describe("Get clients Tests", () => {
  test("lists the clients from the API", async () => {
    jest.spyOn(instance, "get").mockResolvedValue({ data: [client] });
    render(
      <RenderWithRouterMatch>
        <ClientsView />
      </RenderWithRouterMatch>
    );

    expect(screen.getByText("Add client")).toBeInTheDocument();
    expect(await screen.findByText("Uganda")).toBeInTheDocument();
  });
});
