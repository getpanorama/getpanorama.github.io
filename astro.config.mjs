// @ts-check
import { defineConfig, passthroughImageService } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  site: "https://getpanorama.github.io",
  image: { service: passthroughImageService() },
  integrations: [
    starlight({
      title: "Panorama",
      description: "Brazil and every country, ready to cite: states, cities, area codes (DDD), exchange rates (PTAX) and 250 countries. For JavaScript, TypeScript, spreadsheets and AI assistants. Offline, typed, with sources.",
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
            description: "Brazil and every country, ready to cite: states, cities, area codes (DDD), exchange rates (PTAX) and 250 countries, for JavaScript, TypeScript, spreadsheets and AI assistants; offline, typed, with sources.",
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
        { label: "Latest week", slug: "this-week" },
        {
          label: "Start",
          items: [
            { label: "Start here", slug: "docs/start" },
            { label: "JavaScript and TypeScript", slug: "docs/start/js" },
            { label: "AI assistants (MCP)", slug: "docs/start/ai" },
            { label: "For AI agents", slug: "docs/agents" },
            { label: "Spreadsheets and newsrooms", slug: "docs/start/sheets" },
            { label: "Python and other languages", slug: "docs/start/python" },
          ],
        },
        {
          label: "Guides",
          items: [
            { label: "Snippets", slug: "docs/snippets" },
            { label: "Recipes", slug: "docs/recipes" },
          ],
        },
        {
          label: "Reference",
          items: [
            { label: "API reference", slug: "docs/api" },
            { label: "CLI and MCP", slug: "docs/cli" },
            { label: "Spreadsheet columns", slug: "docs/start/columns" },
            { label: "Datasets", items: [{ autogenerate: { directory: "docs/datasets" } }] },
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
        { label: "Changelog", slug: "docs/changelog" },
      ],
    }),
  ],
});
