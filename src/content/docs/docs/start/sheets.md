---
title: Spreadsheets and newsrooms
description: CSV files for Excel, LibreOffice and Google Sheets, and the weekly trends compared with the usual.
editUrl: false
---

No code needed. Click a file to download it, then open it in Excel, LibreOffice or Google Sheets. Column and country names are in Portuguese.

- **[paises-e-territorios.csv](https://github.com/getpanorama/panorama/releases/latest/download/paises-e-territorios.csv)**: 250 countries: names, flag, capital, currencies, languages, dialing code, neighbors, time zones, population
- **[estados-e-provincias.csv](https://github.com/getpanorama/panorama/releases/latest/download/estados-e-provincias.csv)**: states and provinces of every country: capital, neighbors, coast, area, population; for Brazil also region, area codes (DDD) and biomes
- **[ddd-por-estado.csv](https://github.com/getpanorama/panorama/releases/latest/download/ddd-por-estado.csv)**: Brazilian area codes and their states. By city: Anatel's [PGCN.csv](https://www.anatel.gov.br/dadosabertos/PDA/Codigo_Nacional/PGCN.csv)
- **[cotacoes-ptax-banco-central.csv](https://github.com/getpanorama/panorama/releases/latest/download/cotacoes-ptax-banco-central.csv)**: Central Bank of Brazil exchange rates (PTAX), 10 currencies, latest day
- **[cotacoes-ptax-historico.csv](https://github.com/getpanorama/panorama/releases/latest/download/cotacoes-ptax-historico.csv)**: the same, every business day of the last 365 days
- **[em-alta-na-wikipedia.csv](https://github.com/getpanorama/panorama/releases/latest/download/em-alta-na-wikipedia.csv)**: the week's most read Wikipedia articles, by language and country
- **[atencao-do-noticiario-por-pais.csv](https://github.com/getpanorama/panorama/releases/latest/download/atencao-do-noticiario-por-pais.csv)**: how much the news covered each country last week
- **[populacao-regional-europeia.csv](https://github.com/getpanorama/panorama/releases/latest/download/populacao-regional-europeia.csv)**: population of European regions (Eurostat)
- **[lugares-povoados-do-mundo.csv](https://github.com/getpanorama/panorama/releases/latest/download/lugares-povoados-do-mundo.csv)**: every place over 1,000 people (about 39 MB)
- **[LICENCAS.md](https://github.com/getpanorama/panorama/releases/latest/download/LICENCAS.md)**: who to credit for each file

Files are a snapshot from the release date and do not update by themselves. A data release usually comes out every two weeks; these links always get the latest. For today's exchange rate, see the Central Bank's site.

Every column explained: [Spreadsheet columns](/docs/start/columns/).

## Opening the files

- **Excel in Portuguese:** double-click. Codes lose leading zeros (`004` becomes `4`). To keep them, use *Data > From Text/CSV* and set those columns to *Text*, or use the letter codes (`codigo_iso2`, `codigo_iso_3166_2`, `codigo_geonames`).
- **Google Sheets:** set *File > Settings > Locale* to Brazil, then *File > Import > Upload*, *Separator type: Semicolon*. Keep *Convert text to numbers* on so you can chart; turning it off keeps leading zeros but makes numbers text.
- **Other Excel or LibreOffice:** separator `;`, decimal comma, code columns as *Text*.

## Keeping a sheet up to date

A linked sheet refreshes from the latest release instead of a downloaded copy. Use these addresses (the files of the latest release, as the repository holds them), with the file name from the list above:

`https://raw.githubusercontent.com/getpanorama/panorama/main/downloads/paises-e-territorios.csv`

- **Google Sheets:** in an empty cell, `=IMPORTDATA("https://raw.githubusercontent.com/getpanorama/panorama/main/downloads/cotacoes-ptax-banco-central.csv"; ";"; "pt_BR")`. That is the Brazil locale; with the US locale, separate the arguments with commas: `=IMPORTDATA("…", ";", "pt_BR")`. Google refreshes it about every hour. Large files (places, about 39 MB) are over Google's limit: download them.
- **Excel:** *Data > From Web*, paste the address, then *Transform Data* and set the delimiter to semicolon. *Data > Refresh All* gets the latest release.
- **LibreOffice Calc:** *Sheet > Link to External Data*, paste the address, separator `;`.

The files change only when a release comes out, usually every two weeks.

Dialing codes have no plus sign (`55`, `1 876`) so spreadsheets don't treat them as math.

## Brazil: joining with IBGE

- Join on `sigla_uf` (`MG`) or `codigo_uf` (`31`, IBGE's state number).
- Do not use `codigo_regional_1`: it is GeoNames' own number (Minas Gerais is `15`, which at IBGE is Pará).
- In the places file, `codigo_regional_2` is the 7-digit IBGE municipality code. A municipality can have several rows (seat and districts), so count by that code.
- GeoNames links 5,524 of Brazil's 5,570 municipalities and leaves the code empty on a few rows, São Paulo among them: totals by municipality come out a little short, and São Paulo needs adding by hand.

## Weekly trends

[Latest week](/this-week/) shows what stood out on Wikipedia and in the news. `vezes_o_normal` is the week divided by the average of the four before: `3` means three times the usual. `base_pequena` = `sim` means the usual was too small (under 1,000 views or articles) or a past week had none; then `vezes_o_normal` may be empty.

Before you publish:

- Check `semana_inicio` and `semana_fim`. Wikimedia publishes a week a few days after it ends.
- For what Brazil read, use rows where `lista` is `por país` and `codigo_pais_iso2` is `BR`. The Portuguese edition is read everywhere.
- `por país` lists have only the ranking: no comparison columns, rounded counts (`visualizacoes_no_ranking`), mixed language editions.
- They hold only each list's top articles, not per-country readers of any article.
- Lists may include adult content and bot traffic. Check surprising rows.
- Don't headline a `base_pequena` = `sim` row: it is often a page that had almost no readers, or a renamed one. One topic can appear twice under two titles.
- GDELT (news) is automatic and leans English: it measures volume, not importance. The news file is sorted by `artigos_na_semana`; `eventos_noticiados` counts events, not articles.

## Cities and population

- Places file: drop rows with `tipo_geonames` = `PPLX` (neighborhoods) before adding up populations.
- `populacao_informada_pela_fonte_ano_varia` comes from GeoNames, with varying years. Not a census.
- `populacao_wikidata` (countries, states) is Wikidata's latest figure, year in `ano_da_populacao_wikidata`. Not a census: for Brazil, use IBGE.
- States: `capital` is empty where sources disagree; `fonte_da_capital` says the source. `biomas` is alphabetical, not by area.

## Credit

- Wikipedia: "Fonte: Wikimedia Foundation (visualizações de páginas), via Panorama."
- News: "Fonte: GDELT Project (https://www.gdeltproject.org/), via Panorama." Required by GDELT.
- Exchange rates: "Fonte: Banco Central do Brasil, PTAX (fechamento)." Quote `cotacao_venda`, the selling rate.
- Area codes: "Fonte: Anatel, Códigos Nacionais."
- Countries, states, cities: "Fonte: GeoNames (CC BY 4.0) e Natural Earth." With the Wikidata columns (population, capitals in Portuguese, demonyms): "Fonte: GeoNames (CC BY 4.0), Natural Earth e Wikidata."

Commercial use is fine; charts and articles need only the credit. PTAX is under the Open Database License: share-alike applies only if you redistribute the database itself, not a chart or a figure from it. Full terms on each [dataset page](/docs/datasets/).
