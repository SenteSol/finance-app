import { render, screen } from "@testing-library/react";
import GetLoansView from "../../../../views/loans/get-loans-view/get-loans-view";
import { RenderWithRouterMatch } from "../../../test-utils";

describe("Get Loan Tests", () => {
  test("Get Loans page should render", () => {
    render(
      <RenderWithRouterMatch>
        <GetLoansView />
      </RenderWithRouterMatch>
    );
    expect(screen.getByText("Add loan")).toBeTruthy();
  });
});
