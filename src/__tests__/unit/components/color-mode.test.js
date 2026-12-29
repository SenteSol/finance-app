import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { ColorModeProvider } from "../../../components/color-mode";
import ColorModeButton from "../../../components/color-mode/color-mode-button";

const renderButton = () =>
  render(
    <ColorModeProvider>
      <ColorModeButton />
    </ColorModeProvider>
  );

const setSystemMode = isDark => {
  window.matchMedia = () => ({ matches: isDark, addListener: () => {}, removeListener: () => {} });
};

describe("Colour mode", () => {
  const { matchMedia } = window;
  beforeEach(() => localStorage.clear());
  afterAll(() => {
    window.matchMedia = matchMedia;
  });

  test("follows the system setting at first", () => {
    setSystemMode(true);
    renderButton();
    expect(screen.getByLabelText("Switch to light mode")).toBeInTheDocument();
  });

  test("remembers the chosen mode", () => {
    setSystemMode(false);
    const { unmount } = renderButton();
    fireEvent.click(screen.getByLabelText("Switch to dark mode"));
    expect(screen.getByLabelText("Switch to light mode")).toBeInTheDocument();
    unmount();
    renderButton();
    expect(screen.getByLabelText("Switch to light mode")).toBeInTheDocument();
  });
});
