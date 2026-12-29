import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import starlightLinksValidator from "starlight-links-validator";

const repo = "https://github.com/tsukori-app/Tsukori-Docs";

export default defineConfig({
  site: "https://docs.tsukori.com",
  integrations: [
    starlight({
      title: "Tsukori Docs",
      description: "Documentation for Tsukori, a native desktop database workbench.",
      logo: {
        light: "./src/assets/tsukori-horizontal-3d-light.svg",
        dark: "./src/assets/tsukori-horizontal-3d-dark.svg",
        alt: "Tsukori",
        replacesTitle: true,
      },
      customCss: ["./src/styles/brand.css"],
      social: [{ icon: "github", label: "GitHub", href: repo }],
      editLink: { baseUrl: `${repo}/edit/main/` },
      // Pages without a translation show the English text.
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        vi: { label: "Tiếng Việt", lang: "vi" },
      },
      sidebar: [
        {
          label: "Get started",
          translations: { vi: "Bắt đầu" },
          items: ["index", "installation", "connections"],
        },
        {
          label: "Use Tsukori",
          translations: { vi: "Sử dụng Tsukori" },
          items: [
            "explorer",
            "sql-editor",
            "data-grid",
            "charts-values",
            "import-export",
            "compare",
            "projects-files",
            "sessions",
            "drivers-themes",
            "shortcuts",
          ],
        },
        {
          label: "AI",
          items: ["ai-chat", "ai-apps"],
        },
        {
          label: "Build a plugin",
          translations: { vi: "Viết plugin" },
          items: [
            "plugins/overview",
            "plugins/manifest",
            "plugins/protocol",
            "plugins/types",
            "plugins/quickstarts",
            "plugins/packaging",
          ],
        },
      ],
      plugins: [starlightLinksValidator({ errorOnFallbackPages: false })],
    }),
  ],
});
