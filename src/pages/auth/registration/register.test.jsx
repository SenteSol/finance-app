import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import RegisterView from ".";
import { instance } from "../../../lib/api/client";
import { RenderWithRouterMatch } from "../../../test/test-utils";
import { createToken } from "../../../test/fixtures/token";
import { user } from "../../../test/fixtures/user";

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
