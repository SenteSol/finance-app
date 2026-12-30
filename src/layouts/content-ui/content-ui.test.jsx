import { fireEvent, render, screen } from "@testing-library/react";
import ContentUI from ".";
import store from "../../redux/combineStore";
import { loginUserAction } from "../../features/auth/redux/auth.types";
import { RenderWithRouterMatch } from "../../test/test-utils";

test("shows who is logged in, and logs out", () => {
  localStorage.jwtToken = "token";
  store.dispatch(loginUserAction({ firstName: "Test", lastName: "User" }));
  render(
    <RenderWithRouterMatch path="/loans">
      <ContentUI title="Loans">Content</ContentUI>
    </RenderWithRouterMatch>
  );
  expect(screen.getByText("Test User")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Loans" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "Clients" })).not.toHaveAttribute("aria-current");

  fireEvent.click(screen.getByText("Log out"));
  expect(localStorage.jwtToken).toBeUndefined();
  expect(store.getState().authentication.isAuthenticated).toBe(false);
});
