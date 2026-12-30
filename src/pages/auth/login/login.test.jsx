import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import LoginView from "./login-view";
import { instance } from "../../../lib/api/client";
import store from "../../../redux/combineStore";
import { RenderWithRouterMatch } from "../../../test/test-utils";
import { createToken } from "../../../test/fixtures/token";
import { user } from "../../../test/fixtures/user";

describe("Login Tests", () => {
  test("shows why a login failed, then signs in", async () => {
    const post = vi
      .spyOn(instance, "post")
      .mockRejectedValueOnce({ response: { data: { error: "Incorrect Password" } } })
      .mockResolvedValueOnce({ data: { token: createToken({ firstName: user.firstName }) } });
    render(
      <RenderWithRouterMatch>
        <LoginView />
      </RenderWithRouterMatch>
    );

    fireEvent.change(screen.getByLabelText("Email"), { target: { value: user.email } });
    fireEvent.change(screen.getByLabelText("Password"), { target: { value: user.password } });
    fireEvent.click(screen.getByRole("button", { name: "Log in" }));
    expect(await screen.findByText("Incorrect Password")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Log in" }));
    await waitFor(() => expect(store.getState().authentication.isAuthenticated).toBe(true));
    expect(post).toHaveBeenLastCalledWith("auth/login", { email: user.email, password: user.password });
  });
});
