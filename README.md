# Panorama documentation site

The site at [getpanorama.github.io](https://getpanorama.github.io) for [`@getpanorama/data`](https://github.com/getpanorama/panorama).

The landing page and the start guides are written here, in `src/content/docs`. Everything else is generated at build time from the Panorama repository at its **latest release tag** (`scripts/sync.mjs`): the API reference, recipes, CLI, licenses and changelog come from its Markdown, the dataset pages from its manifests and schemas, and the "This week" page from the weekly trends. The site always documents the version people install.

```sh
npm ci
npm run dev     # sync, then the dev server
npm run build   # sync, then the static site in dist/
```

Built with [Astro Starlight](https://starlight.astro.build). No analytics and no cookies. Deployed to GitHub Pages by `.github/workflows/deploy.yml` on push, every Tuesday and on each Panorama release.

Code under the Apache License 2.0. The data and the generated pages keep the terms of their sources; see the [data licenses](https://getpanorama.github.io/docs/trust/licenses/).
