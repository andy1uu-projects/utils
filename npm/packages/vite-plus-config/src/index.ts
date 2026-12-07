import { defineConfig, type UserConfig } from "vite-plus";

const vitePlusConfig: UserConfig = defineConfig({
  fmt: {
    printWidth: 100,
    tabWidth: 2,
    useTabs: false,
    semi: true,
    singleQuote: false,
    trailingComma: "all",
    bracketSpacing: true,
    arrowParens: "always",
  },
  lint: {
    // Your shared Oxlint rules
  },
  check: {
    // Your shared vp check defaults
  },
  test: {
    // Your shared Vitest defaults
  },
  staged: {
    // Your shared staged-file checks
  },
});

export default vitePlusConfig;
