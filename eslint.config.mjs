import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import globals from "globals";
import tseslint from "typescript-eslint";
import json from "@eslint/json";
import markdown from "@eslint/markdown";
import css from "@eslint/css";
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    plugins: { js, stylistic },
    extends: ["js/recommended"],
    languageOptions: { globals: globals.node },
    rules: {
      "stylistic/semi": ["error", "never"],
      "stylistic/quotes": ["error", "single"],
      "stylistic/indent": ["error", 2],
      "stylistic/comma-dangle": ["error", "never"],
      "stylistic/space-before-function-paren": ["error", "always"],
      "stylistic/no-multiple-empty-lines": ["error", { max: 1 }],
      "stylistic/brace-style": ["error", "1tbs"],
      "stylistic/arrow-parens": ["error", "always"],
      "stylistic/eol-last": ["error", "always"],
      "stylistic/no-trailing-spaces": "error",
      "no-var": "error",
      "prefer-const": "error",
    },
  },
  tseslint.configs.recommended,
  { files: ["**/*.json5"], plugins: { json }, language: "json/json5", extends: ["json/recommended"] },
  { files: ["**/*.md"], plugins: { markdown }, language: "markdown/gfm", extends: ["markdown/recommended"] },
  { files: ["**/*.css"], plugins: { css }, language: "css/css", extends: ["css/recommended"] },
]);
