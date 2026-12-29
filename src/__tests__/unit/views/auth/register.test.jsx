import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import RegisterView from "../../../../views/auth/registration";
import { instance } from "../../../../config/client";
import { RenderWithRouterMatch } from "../../../test-utils";
import { createToken } from "../../../__fixtures__/token";
import { user } from "../../../__fixtures__/user";

const LABELS = {
  firstName: "First name",
  lastName: "Last name",
  email: "Email",
  password: "Password",
  confirmPassword: "Confirm password"
};

test("Registers a new user", async () => {
  const post = vi.spyOn(instance, "post").mockResolvedValue({ data: { token: createToken({}) } });
  render(
    <RenderWithRouterMatch>
      <RegisterView />
    </RenderWithRouterMatch>
  );

  Object.entries(LABELS).forEach(([field, label]) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value: user[field] } })
  );
  fireEvent.click(screen.getByRole("button", { name: "Create account" }));

  await waitFor(() => expect(post).toHaveBeenCalled());
  const [, sent] = post.mock.calls[0];
  expect(sent).toMatchObject({ firstName: user.firstName, lastName: user.lastName, email: user.email });
});
