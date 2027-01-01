---
title: JavaScript and TypeScript
description: Install the package and import only the data you need.
editUrl: false
---

```sh
npm install @getpanorama/data
```

Import only what you need: a page with countries never loads cities. Everything is typed, and nothing is fetched at run time.

In a bundle (minified and gzipped): countries about 38 KB, one country's states about 7 KB, Brazil's cities about 190 KB, the latest exchange rates under 1 KB. Install size is about 33 MB. [Sizes of every path](/docs/api/).

Code under Apache-2.0; the data is free to use, commercial use included, with credit ([data licenses](/docs/trust/licenses/)).

It is an ES module: in plain Node, use a `.mjs` file or run `npm pkg set type=module`. `require()` works on Node 20.19+ (20.x) or 22.12+.

## One import for the usual questions

```ts
import { getCountry, getCountries, getStates, getCities, getRate, getAreaCode } from "@getpanorama/data";

await getCountry("Brasil");                        // a code or a name
await getCountries({ locale: "pt-BR" });           // 250, sorted, for a select
await getStates("BR");                             // 27, by name
await getCities("BR", { state: "SP", limit: 10 }); // largest first; also { search: "campinas" }
await getRate("USD");                              // reais per dollar, newest in this release
await getAreaCode("(21) 99999-0000");              // DDD 21, Rio de Janeiro
```

Calculated, with no data files: `getSunTimes(city, date)` (sunrise and sunset on the local clock), `getDistance(a, b)`, `getCities("BR", { near: city })` (nearest first) and `getHolidays("BR", 2027)`.

Each function loads only its own data, the first time you call it. A wrong country, state, currency or option is an error that says what to pass, not an empty list. More, by level: [snippets](/docs/snippets/).

## Without await

Each dataset also has its own path, for synchronous code or the smallest bundle:

```ts
import { getCountry, searchCountries, getCountriesByCallingCode } from "@getpanorama/data/global/countries";

getCountry("BR")?.capital; // "Brasilia", as GeoNames spells it; "Brasília": getCountryCapitalNames("BR", "pt-BR") in global/names
searchCountries("bra").map((country) => country.codes.iso2); // Brazil first
getCountriesByCallingCode("+351")[0]?.name; // "Portugal"
```

## Names in any language

Loaded one language at a time. Missing names are `undefined`.

```ts
import { getCountryName, getDivisionName, getDemonym } from "@getpanorama/data/global/names";

await getCountryName("DE", "ja"); // "ドイツ"
await getDivisionName("BR-MT", "ja"); // "マットグロッソ州"
await getDemonym("BR", "en"); // "Brazilian"
```

## Facts

Languages, driving side, population and, for states, capital, neighbors, coast and area. Missing facts are `null`.

```ts
import { getCountryFacts, loadDivisionFacts } from "@getpanorama/data/global/facts";

getCountryFacts("BR")?.drivingSide; // "right"
(await loadDivisionFacts("BR-MT"))?.areaKm2; // 903208.03
```

## Cities

```ts
import { loadCities } from "@getpanorama/data/global/cities/load";

const cities = await loadCities("BR"); // loaded only when you ask
```

Building a state, then city select? [Copy this recipe](/docs/recipes/#state-then-city-a-cascading-select).

## States of a country

```ts
import { loadAdministrativeDivisions } from "@getpanorama/data/global/divisions/load";

const states = await loadAdministrativeDivisions("BR"); // 27, loaded only when you ask
states.find((state) => state.isoCode === "BR-SP")?.name; // "São Paulo"
```

## Brazil

```ts
import { getStatesByAreaCode, getAreaCodesByState } from "@getpanorama/data/brazil/area-codes";
import { getBiomesByState } from "@getpanorama/data/brazil/biomes";

getStatesByAreaCode("61").map((state) => state.isoCode); // ["BR-DF", "BR-GO"]
getAreaCodesByState("SP").map((code) => code.areaCode); // ["11", "12", …, "19"]
getBiomesByState("MT").map((biome) => biome.name); // ["Amazônia", "Cerrado", "Pantanal"]
```

## Exchange rates and trends

```ts
import { getCurrencyQuotes } from "@getpanorama/data/economics/ptax";
import { getWikipediaTrends } from "@getpanorama/data/trends";

getCurrencyQuotes("USD")[0]?.rateSell; // reais per dollar on referenceDate: the newest closing in this release, not today's
getWikipediaTrends("pt").slice(0, 5); // last week's most read on pt.wikipedia
```

## Next

- [Recipes](/docs/recipes/): country select, phone field, state and city select.
- [API reference](/docs/api/): every function, and its size.
- [Data licenses](/docs/trust/licenses/): the credit to show.
