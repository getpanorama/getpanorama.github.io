---
title: JavaScript and TypeScript
description: Install the package, run your first query, and import only what you need.
editUrl: false
---

## Quickstart

```sh
npm install @getpanorama/data
```

Save this as `index.mjs`:

```js
import { getStates, getCities, getRate } from "@getpanorama/data";

const states = await getStates("BR");
const cities = await getCities("BR", { state: "SP", limit: 3 });
const dollar = await getRate("USD");

console.log(states.length);                   // 27
console.log(cities.map((city) => city.name)); // [ 'São Paulo', 'Guarulhos', 'Campinas' ]
console.log(dollar.rateSell);                 // reais per dollar, newest in this release
```

Run it with `node index.mjs`.

## The root functions

One import, ten functions. Each loads only its own data, the first time you call it.

```ts
import { getCountry, getCountries, getStates, getCities, getRate, getAreaCode } from "@getpanorama/data";

await getCountry("Brasil");                        // a code or a name
await getCountries({ locale: "pt-BR" });           // 250, sorted, for a select
await getStates("BR");                             // 27, by name
await getCities("BR", { search: "campinas" });     // exact name first
await getAreaCode("(21) 99999-0000");              // DDD 21, Rio de Janeiro
await getRate("EUR", "24/12/2026");                // the rate in force that day
```

Calculated, with no data files: `getSunTimes(city, date)` (sunrise and sunset on the local clock), `getDistance(a, b)`, `getCities("BR", { near: city })` (nearest first) and `getHolidays("BR", 2027)`.

A wrong country, state, currency or option is an error that says what to pass, with a stable `error.code`. More, by level: [snippets](/docs/snippets/). Every function: [API reference](/docs/api/#root-functions).

## Without await

Each dataset also has its own path, for synchronous code, names in 104 languages, facts and biomes:

```ts
import { getCountry, searchCountries } from "@getpanorama/data/global/countries";
import { getCountryName } from "@getpanorama/data/global/names";
import { getBiomesByState } from "@getpanorama/data/brazil/biomes";

searchCountries("bra").map((country) => country.codes.iso2); // Brazil first
await getCountryName("DE", "ja");                            // "ドイツ"
getBiomesByState("MT").map((biome) => biome.name);           // ["Amazônia", "Cerrado", "Pantanal"]
```

## Install notes

- **Size in a bundle** (minified and gzipped): `getStates("BR")` about 40 KB, `getCities("BR")` about 190 KB, `getRate` about 48 KB, `getAreaCode` about 2 KB. Install size is about 33 MB. [Sizes of every path](/docs/api/#bundle-size).
- **Modules:** in plain Node, use a `.mjs` file or run `npm pkg set type=module`. `require()` works on Node 20.19+ (20.x) or 22.12+.
- **License:** code under Apache-2.0; the data is free to use, commercial use included, with credit ([data licenses](/docs/trust/licenses/)).

## Next

- [Snippets](/docs/snippets/): one task in a few lines.
- [Recipes](/docs/recipes/): a feature end to end, such as a state and city select.
- [API reference](/docs/api/): every function, and its size.
