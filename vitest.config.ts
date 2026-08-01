import { defineConfig } from "vitest/config";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const configDirectory = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
    root: "./",
    testTimeout: 10000,
    setupFiles: [],
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx", ".mjs"],
    alias: [
      { find: "@", replacement: resolve(configDirectory, "./dist") },
      { find: "~", replacement: resolve(configDirectory, "./dist") },
      {
        find: /^\.\.\/\.\.\/src/,
        replacement: resolve(configDirectory, "./dist"),
      },
    ],
  },
});
