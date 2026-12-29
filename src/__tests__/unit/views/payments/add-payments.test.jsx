import { render } from "@testing-library/react";
import AddPaymentsView from "../../../../views/payments/add-payments-view";
import { RenderWithRouterMatch } from "../../../test-utils";

describe("Add Payments Tests", () => {
  test("Add Payments page should render", async () => {
    const { getByText } = render(
      <RenderWithRouterMatch>
        <AddPaymentsView />
      </RenderWithRouterMatch>
    );
    expect(getByText("Cancel")).toBeInTheDocument();
  });
});
