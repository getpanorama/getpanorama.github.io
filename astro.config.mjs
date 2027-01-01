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
      head: [
        { tag: "meta", attrs: { property: "og:image", content: "https://getpanorama.github.io/og.png" } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { property: "og:image:alt", content: "Panorama: The world fits. Reference data you can cite." } },
        { tag: "meta", attrs: { name: "twitter:image", content: "https://getpanorama.github.io/og.png" } },
        { tag: "link", attrs: { rel: "apple-touch-icon", href: "/apple-touch-icon.png" } },
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          content: JSON.stringify({
            "@context": "https://schema.org", "@type": "SoftwareSourceCode", name: "Panorama (@getpanorama/data)",
            description: "Reference data you can cite: countries, cities, time zones, exchange rates and weekly trends for JavaScript and TypeScript, offline, typed and sourced.",
            codeRepository: "https://github.com/getpanorama/panorama", url: "https://getpanorama.github.io", license: "https://www.apache.org/licenses/LICENSE-2.0",
            programmingLanguage: "TypeScript", runtimePlatform: "Node.js", sameAs: ["https://www.npmjs.com/package/@getpanorama/data"],
          }),
        },
      ],
      customCss: ["./src/styles/theme.css"],
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/getpanorama/panorama" },
        { icon: "npm", label: "npm", href: "https://www.npmjs.com/package/@getpanorama/data" },
      ],
      lastUpdated: false,
      pagination: true,
      sidebar: [
        { label: "Explore", slug: "explore" },
        {
          label: "Start",
          items: [
            { label: "Overview", slug: "docs/start" },
            { label: "JavaScript and TypeScript", slug: "docs/start/js" },
            { label: "AI assistants (MCP)", slug: "docs/start/ai" },
            { label: "Spreadsheets and newsrooms", slug: "docs/start/sheets" },
            { label: "Spreadsheet columns", slug: "docs/start/columns" },
            { label: "Python and other languages", slug: "docs/start/python" },
          ],
        },
        { label: "Snippets", slug: "docs/snippets" },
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
        { label: "Latest week", slug: "this-week" },
        { label: "Changelog", slug: "docs/changelog" },
      ],
    }),
  ],
});
