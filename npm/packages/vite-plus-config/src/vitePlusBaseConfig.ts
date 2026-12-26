import { defineConfig } from "vite-plus";
import type { UserConfig } from "vite-plus";

const vitePlusBaseConfig: UserConfig = defineConfig({
  check: {
    fmt: true,
    lint: true,
  },
  fmt: {
    arrowParens: "always",
    bracketSameLine: false,
    bracketSpacing: true,
    endOfLine: "lf",
    insertFinalNewline: true,
    printWidth: 100,
    semi: true,
    singleQuote: false,
    sortImports: true,
    sortTailwindClasses: true,
    sortTailwindcss: {
      functions: ["cn", "clsx", "cva"],
    },
    tabWidth: 2,
    trailingComma: "all",
    useTabs: false,
  },
  lint: {
    categories: {
      correctness: "error",
      nursery: "error",
      pedantic: "error",
      perf: "error",
      restriction: "error",
      style: "error",
      suspicious: "error",
    },
    overrides: [
      {
        files: ["**/vite.config.ts"],
        rules: {
          "import/no-default-export": "off",
        },
      },
    ],
    plugins: [
      "eslint",
      "typescript",
      "unicorn",
      "react",
      "react-perf",
      "nextjs",
      "oxc",
      "import",
      "jsdoc",
      "jsx-a11y",
      "node",
      "promise",
      "jest",
      "vitest",
    ],
    rules: {
      curly: ["error", "all"],
      "eslint/no-duplicate-imports": ["error", { allowSeparateTypeImports: true }],
      "eslint/sort-imports": "off",
      "import/no-default-export": "off",
      "import/no-named-export": "off",
      "import/prefer-default-export": ["error", { target: "single" }],
      "typescript/consistent-type-imports": [
        "error",
        {
          fixStyle: "separate-type-imports",
          prefer: "type-imports",
        },
      ],
      "unicorn/filename-case": [
        "error",
        {
          cases: {
            camelCase: true,
            pascalCase: true,
          },
        },
      ],
    },
  },
  staged: {
    // Your shared staged-file checks
  },
  test: {
    // Your shared Vitest defaults
  },
});

export default vitePlusBaseConfig;
