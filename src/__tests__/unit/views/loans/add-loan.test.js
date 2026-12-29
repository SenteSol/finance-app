import React from "react";
import MatchMediaMock from "jest-matchmedia-mock";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import AddLoanView from "../../../../views/loans/add-loans-view";
import { RenderWithRouterMatch } from "../../../test-utils";
import store from "../../../../redux/combineStore";
import { instance } from "../../../../config/client";
import { getClientsAction } from "../../../../redux/actions/clients/actions/client.types";
import { loans } from "../../../__fixtures__/loans";

let matchMedia;

describe("Add Loans Tests", () => {
  beforeAll(() => {
    matchMedia = new MatchMediaMock();
  });

  afterEach(() => {
    matchMedia.clear();
  });
  test("Add Loans page should render", async () => {
    const { getByText } = render(
      <RenderWithRouterMatch>
        <AddLoanView />
      </RenderWithRouterMatch>
    );
    expect(getByText("Cancel")).toBeInTheDocument();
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
    store.dispatch(getClientsAction([{ clientName: "Test Client" }]));
    jest.spyOn(instance, "get").mockResolvedValue({ data: [{ clientName: "Test Client" }] });
    const post = jest.spyOn(instance, "post").mockRejectedValueOnce({ response: { data: { message: "Try again" } } });
    render(
      <RenderWithRouterMatch>
        <AddLoanView />
      </RenderWithRouterMatch>
    );
    const pick = (label, option) => {
      fireEvent.mouseDown(screen.getByLabelText(label));
      fireEvent.click(screen.getByRole("option", { name: option }));
    };
    const amount = screen.getByLabelText("Amount");
    fireEvent.change(amount, { target: { value: "2500" } });
    fireEvent.change(screen.getByLabelText("Interest rate (%)"), { target: { value: "5" } });
    pick("Client", "Test Client");
    pick("Currency", "USD");
    expect(amount).toHaveValue("2500");

    fireEvent.click(screen.getByRole("button", { name: "Add loan" }));
    expect(await screen.findByText("Try again")).toBeInTheDocument();
    expect(amount).toHaveValue("2500");
    expect(post).toHaveBeenCalledWith(
      "finance",
      expect.objectContaining({ client: "Test Client", amount: "2500", rate: "5", currency: "USD" })
    );

    post.mockResolvedValueOnce({ data: {} });
    fireEvent.click(screen.getByRole("button", { name: "Add loan" }));
    await waitFor(() => expect(amount).toHaveValue(""));
  });
});
