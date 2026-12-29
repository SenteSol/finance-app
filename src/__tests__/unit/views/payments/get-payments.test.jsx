import { render } from "@testing-library/react";
import GetPaymentsView from "../../../../views/payments/get-payments-view/get-payments-view";
import { RenderWithRouterMatch } from "../../../test-utils";

describe("Get Payments Tests", () => {
  test("Get Payments page should render", async () => {
    const { getByText } = render(
      <RenderWithRouterMatch>
        <GetPaymentsView />
      </RenderWithRouterMatch>
    );
    expect(getByText("Add payment")).toBeInTheDocument();
  });
});
