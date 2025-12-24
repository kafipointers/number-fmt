import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";
import tseslint from "typescript-eslint";
import vitest from "@vitest/eslint-plugin";

export default [
  // Ignore build artifacts
  { ignores: ["dist/**", "node_modules/**"] },

  js.configs.recommended,

  ...tseslint.configs.recommended,

  // If you want stricter type-aware linting, enable this:
  // ...tseslint.configs.recommendedTypeChecked,
  // {
  //   languageOptions: {
  //     parserOptions: { project: true, tsconfigRootDir: import.meta.dirname },
  //   },
  // },

  {
    files: ["**/*.{ts,tsx,js,jsx}"],
    plugins: { prettier: prettierPlugin },
    rules: {
      "prettier/prettier": "error",
    },
  },

  // Vitest-specific rules in test files
  {
    files: ["**/*.{test,spec}.{ts,tsx}"],
    plugins: { vitest },
    rules: {
      ...vitest.configs.recommended.rules,
    },
  },

  // Prettier should be last (turns off conflicting stylistic rules)
  prettier,
];
