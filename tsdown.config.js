import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "source/library/index.js",
  outDir: "tsdown/library",
  dts: false,
  minify: true,
  deps: {
    neverBundle: ["vscode"],
    alwaysBundle: ["@lutherts/error-handling", "@comvar/core-readonly"],
  },
});
