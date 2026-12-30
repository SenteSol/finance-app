import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import FeedbackButton from "../../../components/content-ui/feedback-button";

const renderOn = path =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <FeedbackButton />
    </MemoryRouter>
  );

describe("Feedback button", () => {
  afterEach(() => vi.unstubAllEnvs());

  test("starts a WhatsApp message that says which app and page it is about", () => {
    vi.stubEnv("REACT_APP_FEEDBACK_WHATSAPP", "+256 700 000 000");
    renderOn("/payments/private-loan-id");
    const link = screen.getByRole("link", { name: "Send feedback" });
    const url = new URL(link.href);
    expect(url.origin + url.pathname).toBe("https://wa.me/256700000000");
    expect(url.searchParams.get("text")).toBe("*$enteSol feedback*\nPage: payments\n\n");
    expect(link).toHaveAttribute("target", "_blank");
  });

  test("is left out when there is no number to send it to", () => {
    vi.stubEnv("REACT_APP_FEEDBACK_WHATSAPP", "");
    renderOn("/loans");
    expect(screen.queryByRole("link")).toBeNull();
  });
});
