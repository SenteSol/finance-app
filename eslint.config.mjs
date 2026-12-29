import js from "@eslint/js";
import cypress from "eslint-plugin-cypress";
import { createNodeResolver, flatConfigs as imports } from "eslint-plugin-import-x";
import prettier from "eslint-plugin-prettier/recommended";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
  { ignores: ["build", "coverage"] },
  js.configs.recommended,
  imports.recommended,
  {
    files: ["**/*.{js,jsx,mjs}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } }
    },
    settings: { "import-x/resolver-next": [createNodeResolver({ extensions: [".js", ".jsx", ".mjs"] })] },
    rules: {
      "import-x/no-extraneous-dependencies": "error",
      "import-x/no-named-as-default": "off",
      "import-x/no-named-as-default-member": "off",
      "no-console": ["warn", { allow: ["debug", "error", "warn"] }],
      "no-var": "error",
      "prefer-const": "error",
      eqeqeq: "error"
    }
  },
  {
    files: ["src/**/*.{js,jsx}"],
    plugins: { "react-hooks": reactHooks },
    rules: { "react-hooks/rules-of-hooks": "error" }
  },
  { files: ["src/__tests__/**", "src/setupTests.js"], languageOptions: { globals: globals.vitest } },
  { files: ["cypress/**"], ...cypress.configs.recommended },
  prettier
];
