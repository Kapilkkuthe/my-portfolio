import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://kapilkuthe.me",
  output: "static",
  outDir: "./dist",
  trailingSlash: "always",
  markdown: {
    syntaxHighlight: false,
  },
});
