import { defineConfig } from "astro/config";
import { satteri } from "@astrojs/markdown-satteri";

export default defineConfig({
  site: "https://kapilkuthe.me",
  output: "static",
  outDir: "./_site",
  trailingSlash: "always",
  compressHTML: true,
  markdown: {
    syntaxHighlight: false,
    processor: satteri({
      features: {
        smartPunctuation: false,
      },
    }),
  },
});
