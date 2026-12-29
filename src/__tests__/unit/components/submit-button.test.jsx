import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Form, Formik } from "formik";
import SubmitButton from "../../../components/forms-ui/submit-button";

test("cannot be pressed twice while the form is being sent", async () => {
  let finish;
  const onSubmit = vi.fn(
    () =>
      new Promise(resolve => {
        finish = resolve;
      })
  );
  render(
    <Formik initialValues={{}} onSubmit={onSubmit}>
      <Form>
        <SubmitButton>Save</SubmitButton>
      </Form>
    </Formik>
  );
  const button = screen.getByRole("button", { name: "Save" });

  fireEvent.click(button);
  await waitFor(() => expect(onSubmit).toHaveBeenCalled());
  expect(button).toBeDisabled();
  fireEvent.click(button);
  expect(onSubmit).toHaveBeenCalledTimes(1);

  await act(async () => finish());
  expect(button).toBeEnabled();
});
