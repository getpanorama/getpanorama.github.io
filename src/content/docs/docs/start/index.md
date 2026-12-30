---
title: Start here
description: What Panorama is, what it is not, and where to go next.
editUrl: false
---

Panorama is an npm package of reference data. It covers countries and territories, states and cities, facts such as capitals, neighbors and population, names in 104 languages, time zones, Brazilian area codes (DDD) and Brazil's biomes. It also has the Central Bank of Brazil's official daily exchange rates (PTAX), the population of European regions (Eurostat) and the week's trends on Wikipedia and in the news.

The data lives inside the package, so queries need no network and no key. Every dataset carries its source, import date, license and the attribution to keep.

Not a programmer? The same data comes as [spreadsheets for Excel and Google Sheets](/docs/start/sheets/).

```sh
npm install @getpanorama/data
```

Node.js 18.20 or later with `import`, and `require()` on Node.js 20.19+ (20.x) or 22.12+. Zero dependencies.

## Choose your path

- **[JavaScript and TypeScript](/docs/start/js/):** forms, internationalization, cities on demand, exchange rates.
- **[AI assistants](/docs/start/ai/):** the MCP server, for Claude, Cursor and other clients.
- **[Spreadsheets and newsrooms](/docs/start/sheets/):** the CSV files attached to each release, and the weekly trends.
- **[Python and other languages](/docs/start/python/):** the JSON and CSV files, with their schemas.

## What it is not

- Not live data: each dataset is a dated snapshot, refreshed with new versions of the package.
- Not every place on Earth: cities are the places over 1,000 inhabitants, plus division seats.
- Not a chart library: Panorama ships data and context, and you draw it.

When another package fits better, the [API reference](/docs/api/#when-another-package-fits-better) says which.
