// Adds matchers such as expect(element).toHaveTextContent(/react/i)
import "@testing-library/jest-dom";

// Highcharts checks for CSS features, which jsdom does not implement
window.CSS = { supports: () => false };
