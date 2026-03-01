import { FlatCompat } from "@eslint/eslintrc"; 

const compat = new FlatCompat();

const eslintConfig = [
  {
    plugins: ["@typescript-eslint", "import", "prettier", "next"],
    extends: [
      "eslint:recommended",
      "plugin:@typescript-eslint/recommended",
      "plugin:prettier/recommended",
      "next/core-web-vitals",
      "next",
    ],
    rules: {
      "@typescript-eslint/no-unused-vars": ["warn"],
      "prettier/prettier": ["error"],
    },
  },
];

export default eslintConfig;
