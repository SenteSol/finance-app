// Adds matchers such as expect(element).toBeInTheDocument()
import "@testing-library/jest-dom/vitest";

// Highcharts checks for CSS features, which jsdom does not implement
window.CSS = { supports: () => false };
