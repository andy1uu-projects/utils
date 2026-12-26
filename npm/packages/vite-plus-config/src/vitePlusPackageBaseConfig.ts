import { mergeConfig } from "vite-plus";
import type { UserConfig } from "vite-plus";

import vitePlusBaseConfig from "./vitePlusBaseConfig";

const vitePlusPackageBaseConfig: UserConfig = mergeConfig(vitePlusBaseConfig, {
  pack: {
    clean: true,
    entry: ["./src/index.ts"],
    format: ["esm"],
  },
});

export default vitePlusPackageBaseConfig;
