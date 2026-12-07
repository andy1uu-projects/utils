import { defineConfig, type UserConfig } from 'vite-plus';

const vitePlusPackageBaseConfig: UserConfig =   defineConfig({
  pack: {
    entry: ['./src/index.ts'],
    format: ['esm'],
    clean: true,
  },
}); 

export default vitePlusPackageBaseConfig;
