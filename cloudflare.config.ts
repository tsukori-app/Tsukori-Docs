import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "tsukori-docs",
    compatibilityDate: "2026-12-19",
    assets: {
      htmlHandling: "force-trailing-slash",
      notFoundHandling: "404-page",
    },
    domains: ["docs.tsukori.com"],
  },
});
