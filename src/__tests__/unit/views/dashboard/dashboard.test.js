import React from "react";
import MatchMediaMock from "jest-matchmedia-mock";
import { render, screen } from "@testing-library/react";
import DashboardView from "../../../../views/dashboard/dashboardView";
import { RenderWithRouterMatch } from "../../../test-utils";

let matchMedia;

describe("Dahsboard Tests", () => {
  beforeAll(() => {
    matchMedia = new MatchMediaMock();
  });

  afterEach(() => {
    matchMedia.clear();
  });
  test("Dashboard page should render", () => {
    render(
      <RenderWithRouterMatch>
        <DashboardView />
      </RenderWithRouterMatch>
    );
    expect(screen.getByRole("heading", { name: "Dashboard" })).toBeTruthy();
  });
});
