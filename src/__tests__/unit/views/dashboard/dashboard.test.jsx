import { render, screen } from "@testing-library/react";
import DashboardView from "../../../../views/dashboard/dashboardView";
import { RenderWithRouterMatch } from "../../../test-utils";

describe("Dahsboard Tests", () => {
  test("Dashboard page should render", () => {
    render(
      <RenderWithRouterMatch>
        <DashboardView />
      </RenderWithRouterMatch>
    );
    expect(screen.getByRole("heading", { name: "Dashboard" })).toBeTruthy();
  });
});
