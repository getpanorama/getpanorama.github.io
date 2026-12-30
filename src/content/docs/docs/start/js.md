---
title: JavaScript and TypeScript
description: Install the package and import only the data you need.
editUrl: false
---

```sh
npm install @getpanorama/data
```

Each domain has its own import, so a page that needs countries never loads cities. Records are frozen and fully typed.

The package is ES modules. In a plain Node script, save the file as `.mjs` or run `npm pkg set type=module` once; `require()` also works on Node 20.19+ (20.x) or 22.12+.

```ts
import { getCountry, searchCountries, getCountriesByCallingCode } from "@getpanorama/data/global/countries";

getCountry("BR")?.capital; // "Brasilia"
searchCountries("bra").map((country) => country.codes.iso2); // Brazil first
getCountriesByCallingCode("+351")[0]?.name; // "Portugal"
```

## Names in the user's language

Names load one language at a time, on demand.

```ts
import { getCountryName, getCurrencyName } from "@getpanorama/data/global/names";

await getCountryName("DE", "ja"); // "ドイツ"
await getCurrencyName("BRL", "pt-BR"); // "Real brasileiro"
```

## Facts about countries and states

Facts from Wikidata and the Natural Earth map: official languages, driving side, highest point, population with its year, and for each state its capital, neighbors, coast and area. A fact the source lacks is `null`.

```ts
import { getCountryFacts, loadDivisionFacts } from "@getpanorama/data/global/facts";

getCountryFacts("BR");
// { wikidataId: "Q155", capitalIds: ["Q2844"], officialLanguages: ["pt"], drivingSide: "right", landlocked: false,
//   highestPoint: { wikidataId: "Q739484", elevationM: 2994 }, population: { value: 214211951, year: 2026 } }
await loadDivisionFacts("BR-MT");
// { wikidataId: "Q42824", capitalId: "Q170762", neighbours: ["BR.04", "BR.11", "BR.16", "BR.24", "BR.29", "BR.31"],
//   neighboursSource: "wikidata", crossBorderNeighbours: ["BO.08"], coastal: false, areaKm2: 903208.03,
//   population: { value: 3950330, year: 2026 } }
```

Capitals, demonyms and state names in 104 languages come from `global/names`:

```ts
import { getDemonym, getDivisionName, getCountryCapitalNames } from "@getpanorama/data/global/names";

await getDemonym("BR", "en"); // "Brazilian"
await getDemonym("BR-MT", "pt-BR"); // "mato-grossense"
await getDivisionName("BR-MT", "ja"); // "マットグロッソ州"
await getCountryCapitalNames("ZA", "en"); // ["Pretoria", "Cape Town", "Bloemfontein"]
```

A name Wikidata does not have in that language is `undefined`.

## Brazilian biomes

```ts
import { getBiomesByState, getBiomeName } from "@getpanorama/data/brazil/biomes";

getBiomesByState("MT").map((biome) => biome.name); // ["Amazônia", "Cerrado", "Pantanal"]
getBiomeName("mata-atlantica", "en"); // "Atlantic Forest"
```

A state lists every biome any part of it lies in, in alphabetical order, as on the official 2019 biome map.

## Cities when you need them

```ts
import { loadCities } from "@getpanorama/data/global/cities/load";

const cities = await loadCities("BR"); // Brazil's places only, loaded when you ask
```

## Exchange rates and trends

```ts
import { getCurrencyQuotes } from "@getpanorama/data/economics/ptax";
import { getWikipediaTrends } from "@getpanorama/data/trends";

getCurrencyQuotes("USD")[0]?.rateSell; // the latest PTAX closing rate, in reais
getWikipediaTrends("pt").slice(0, 5); // last week's most read articles on pt.wikipedia
```

## Brazilian phone numbers

The calling code (DDI) comes from the country, and the area code (DDD) narrows it to a state.

```ts
import { getCountriesByCallingCode } from "@getpanorama/data/global/countries";
import { getStatesByAreaCode } from "@getpanorama/data/brazil/area-codes";

getCountriesByCallingCode("+55")[0]?.name; // "Brazil"
getStatesByAreaCode("(21)")[0]?.isoCode; // "BR-RJ"
getStatesByAreaCode("61").map((state) => state.isoCode); // ["BR-GO", "BR-DF"]
```

## Next

- [Recipes](/docs/recipes/): a country select, a phone prefix field, a cascading state and city select.
- [API reference](/docs/api/): every import, function and record, and what each import costs in bytes.
- [Data licenses](/docs/trust/licenses/): the attribution to show in your product.
