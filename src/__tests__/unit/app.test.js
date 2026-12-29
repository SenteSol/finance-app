import React from "react";
import { render, screen } from "@testing-library/react";
import App from "../../App";

const openPage = path => {
  window.history.pushState({}, "", path);
  render(<App />);
};

test("opens the registration page", () => {
  openPage("/register");
  expect(screen.getByRole("heading", { name: "Create an account" })).toBeInTheDocument();
});

test("sends unknown pages, and visitors who are not logged in, to the login page", async () => {
  openPage("/no-such-page");
  expect(await screen.findByRole("heading", { name: "Log in" })).toBeInTheDocument();
  openPage("/loans");
  expect(window.location.pathname).toBe("/");
});
