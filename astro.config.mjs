// @ts-check
import { defineConfig, passthroughImageService } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://getpanorama.github.io",
  image: { service: passthroughImageService() },
  integrations: [
    starlight({
      title: "Panorama",
      description: "Reference data you can cite: countries, cities, time zones, exchange rates and weekly trends for JavaScript and TypeScript. Offline, typed and sourced.",
      logo: { src: "./src/assets/mark.svg" },
      favicon: "/favicon.svg",
      customCss: ["./src/styles/theme.css"],
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/getpanorama/panorama" },
        { icon: "npm", label: "npm", href: "https://www.npmjs.com/package/@getpanorama/data" },
      ],
      lastUpdated: false,
      pagination: true,
      sidebar: [
        {
          label: "Start",
          items: [
            { label: "Overview", slug: "docs/start" },
            { label: "JavaScript and TypeScript", slug: "docs/start/js" },
            { label: "AI assistants (MCP)", slug: "docs/start/ai" },
            { label: "Spreadsheets and newsrooms", slug: "docs/start/sheets" },
            { label: "Python and other languages", slug: "docs/start/python" },
          ],
        },
        { label: "Recipes", slug: "docs/recipes" },
        { label: "Datasets", items: [{ autogenerate: { directory: "docs/datasets" } }] },
        {
          label: "Reference",
          items: [
            { label: "API", slug: "docs/api" },
            { label: "CLI and MCP", slug: "docs/cli" },
            { label: "For AI agents", slug: "docs/agents" },
          ],
        },
        {
          label: "Trust",
          items: [
            { label: "Data transparency", slug: "docs/trust/transparency" },
            { label: "Data licenses", slug: "docs/trust/licenses" },
            { label: "Versioning", slug: "docs/trust/versioning" },
          ],
        },
        { label: "This week", slug: "this-week" },
        { label: "Changelog", slug: "docs/changelog" },
      ],
    }),
  ],
});
