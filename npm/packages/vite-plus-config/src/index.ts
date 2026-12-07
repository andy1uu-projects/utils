import { defineConfig, type UserConfig } from 'vite-plus';

const vitePlusConfig: UserConfig = defineConfig({
  fmt: {
    // Your shared Oxfmt settings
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
