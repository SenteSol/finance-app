import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  envPrefix: "REACT_APP_",
  server: { port: 3000, open: true },
  build: { outDir: "build" },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "src/setupTests.js",
    include: ["src/__tests__/unit/**/*.test.{js,jsx}"],
    restoreMocks: true,
    coverage: {
      include: ["src/**/*.{js,jsx}"],
      exclude: ["src/__tests__/**", "src/index.jsx", "src/setupTests.js"],
      reporter: ["text-summary"],
      thresholds: { statements: 70, branches: 50, functions: 50, lines: 50 }
    }
  }
});
