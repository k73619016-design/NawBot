import eslint from "@eslint/js";
import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  {
    ignores: [
      "eslint.config.js",
      "specs/**",
      ".specify/**",
      ".cursor/**",
      "node_modules/**",
      "dist/**",
      ".wrangler/**",
      "supabase/.temp/**",
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      "@typescript-eslint/consistent-type-imports": [
        "error",
        {
          prefer: "type-imports",
          fixStyle: "separate-type-imports",
        },
      ],
      "@typescript-eslint/consistent-type-assertions": [
        "error",
        {
          assertionStyle: "as",
          objectLiteralTypeAssertions: "never",
        },
      ],
      "@typescript-eslint/ban-ts-comment": [
        "error",
        {
          "ts-expect-error": "allow-with-description",
          "ts-ignore": true,
          "ts-nocheck": true,
        },
      ],
    },
  },
  {
    files: ["packages/db/scripts/**/*.mjs"],
    extends: [tseslint.configs.disableTypeChecked],
    languageOptions: {
      globals: {
        console: "readonly",
        process: "readonly",
      },
    },
  },
  {
    files: ["packages/core/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@nawbot/messaging",
              message:
                "Core depends on ports only; adapters import core, not vice versa.",
            },
            {
              name: "api",
              message: "Core must not depend on transport/delivery apps.",
            },
          ],
          patterns: [
            {
              group: ["**/packages/messaging/**", "**/apps/**"],
              message:
                "Core must depend on ports, not adapters or transport.",
              allowTypeImports: false,
            },
            {
              group: ["@whatsapp/*", "@telegram/*"],
              message: "No vendor SDK imports in core.",
              allowTypeImports: false,
            },
          ],
        },
      ],
    },
  },
  {
    files: ["apps/**/*.{ts,tsx}", "packages/**/*.{ts,tsx}"],
    ignores: [
      "packages/messaging/src/whatsapp/**",
      "packages/messaging/src/telegram/**",
    ],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: [
                "**/packages/messaging/src/whatsapp/**",
                "**/packages/messaging/src/telegram/**",
              ],
              message:
                "Import from @nawbot/messaging public API, not platform internals.",
              allowTypeImports: true,
            },
          ],
        },
      ],
    },
  },
);
