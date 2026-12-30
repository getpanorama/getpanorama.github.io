---
title: Spreadsheets and newsrooms
description: CSV files for Excel, LibreOffice and Google Sheets, and the weekly trends compared with the usual.
editUrl: false
---

No programming needed: every release of Panorama comes with its data as spreadsheet files (CSV). Click a file to download it, then open it in Excel, LibreOffice or Google Sheets. The column names and the country names are in Portuguese.

| File | What is in it |
|---|---|
| [paises-e-territorios.csv](https://github.com/getpanorama/panorama/releases/latest/download/paises-e-territorios.csv) | 250 countries and territories: name in Portuguese and English, flag, capital, continent, currencies, languages, dialing code (DDI), neighbors, time zones, and facts from Wikidata (demonym, official languages, driving side, highest point, population with its year) |
| [estados-e-provincias.csv](https://github.com/getpanorama/panorama/releases/latest/download/estados-e-provincias.csv) | States and provinces of every country: capital, time zones, bordering states, coast, area, population with its year; for Brazil also the region, area codes (DDD) and biomes |
| [ddd-por-estado.csv](https://github.com/getpanorama/panorama/releases/latest/download/ddd-por-estado.csv) | Brazilian area codes (DDD) and the states each one covers. There is no list by city: Anatel's [PGCN.csv](https://www.anatel.gov.br/dadosabertos/PDA/Codigo_Nacional/PGCN.csv) gives every municipality with its DDD |
| [cotacoes-ptax-banco-central.csv](https://github.com/getpanorama/panorama/releases/latest/download/cotacoes-ptax-banco-central.csv) | The Central Bank of Brazil's closing exchange rate (PTAX) for 10 currencies, on the latest business day when the release was made |
| [cotacoes-ptax-historico.csv](https://github.com/getpanorama/panorama/releases/latest/download/cotacoes-ptax-historico.csv) | The same rates for every business day of the last 365 days |
| [em-alta-na-wikipedia.csv](https://github.com/getpanorama/panorama/releases/latest/download/em-alta-na-wikipedia.csv) | The week's most read Wikipedia articles, by language and by country |
| [atencao-do-noticiario-por-pais.csv](https://github.com/getpanorama/panorama/releases/latest/download/atencao-do-noticiario-por-pais.csv) | How much the news covered events in each country, in the latest complete week |
| [populacao-regional-europeia.csv](https://github.com/getpanorama/panorama/releases/latest/download/populacao-regional-europeia.csv) | Population of European regions (Eurostat) |
| [lugares-povoados-do-mundo.csv](https://github.com/getpanorama/panorama/releases/latest/download/lugares-povoados-do-mundo.csv) | Every city, town and village over 1,000 people in the world (large: about 38 MB) |
| [LICENCAS.md](https://github.com/getpanorama/panorama/releases/latest/download/LICENCAS.md) | Who to credit for each file (a text file) |

The files are a snapshot taken when the release was made: they do not update by themselves. A new release usually comes out every week, and these links always point to the latest one. For today's exchange rate, check the Central Bank of Brazil's site.

What each column means, with an example: [Spreadsheet columns](/docs/start/columns/).

## Opening the files

- **Excel set to Portuguese:** double-click the file. Columns and decimals come out right, but codes written with leading zeros lose them (`004` becomes `4`, a state code `02` becomes `2`). If you will look rows up by code, import instead with *Data > From Text/CSV* and set those columns to *Text*, or use the codes that keep their letters (`codigo_iso2`, `codigo_iso_3166_2`, `codigo_geonames`).
- **Google Sheets:** do not just upload and double-click, or everything lands in one column. Set *File > Settings > Locale* to Brazil first, then use *File > Import > Upload* and choose *Separator type: Semicolon*. Leave *Convert text to numbers, dates and formulas* on, so rates and populations are numbers you can chart; turn it off only when you need codes with their leading zeros, and then numbers stay text too.
- **Excel in another language or LibreOffice:** choose semicolon (`;`) as the separator and comma as the decimal sign, and set code columns to *Text* to keep their leading zeros.

For Brazil, the state and places files have `sigla_uf` (`MG`) and `codigo_uf` (`31`, the state number IBGE uses): join with IBGE tables on those. The other numeric state code, `codigo_regional_1`, is GeoNames' own and a different number: Minas Gerais is `15` there, and `15` at IBGE is Pará. In the places file, `codigo_regional_2` is, for Brazil, the 7-digit IBGE municipality code. The places file lists places, not municipalities: a municipality can have several rows (its seat and its districts), so count municipalities by `codigo_regional_2`. GeoNames links 5,524 of Brazil's 5,570 municipalities, and leaves the code empty on a few rows, the city of São Paulo among them: a count or a population total by municipality comes out a little short, and São Paulo needs adding by hand.

Dialing codes come without the plus sign (`55`, `1 876`), so no spreadsheet turns `+1-876` into a calculation.

## The week in the data

[Latest week](/this-week/) shows what stood out on Wikipedia and in the news, each row compared with its usual level: the week divided by the average of the four weeks before, so `3` is three times the usual. In the spreadsheets, that is the `vezes_o_normal` column; `base_pequena` says `sim` when the usual week was too small (under 1,000 views or articles) for the ratio to mean much, or when one of the four weeks before had nothing at all, which leaves `vezes_o_normal` empty.

Before you publish:

- The Portuguese Wikipedia is read in Portugal, Brazil and everywhere else. For what readers in Brazil read, use the rows where `lista` is `por pais` (written without the accent) and `codigo_pais_iso2` is `BR`.
- Check the week: `semana_inicio` and `semana_fim`, near the end of each row, say which week a list covers. Wikimedia publishes a week a few days after it ends.
- The lists include adult content and traffic that may come from bots, as Wikimedia reports it. Check a surprising row.
- GDELT codes news automatically and leans toward English-language sources: it measures how much was written, not how much a story matters.
- Do not headline a row where `base_pequena` is `sim`: a large `vezes_o_normal` there often means a page that had almost no readers before, or a renamed page. One topic can also appear twice under two titles (a redirect).
- The news file is sorted by `artigos_na_semana`, the articles that reported events in each country. `eventos_noticiados` counts the events themselves, so a country can have more events and fewer articles than the one above it.
- Lists by country (`lista` = `por pais`) have no comparison with the weeks before: `vezes_o_normal`, `base_pequena` and the weekly view columns are empty there, because Wikimedia publishes only the ranking for each country.
- The lists hold each country's or edition's most read articles only: they cannot tell how many readers one article had in each country.
- Lists by country mix language editions (see `idioma_da_wikipedia`), and Wikimedia rounds their counts (`visualizacoes_no_ranking`).

## Cities and populations

- `lugares-povoados-do-mundo.csv` lists places, not municipalities. Rows with `tipo_geonames` = `PPLX` are neighborhoods inside a larger place: leave them out before adding up populations.
- `populacao_informada_pela_fonte_ano_varia` is the population GeoNames records, and its year varies from place to place (`data_atualizacao_geonames` says when the row last changed). It is not a census.
- The country and state files have `populacao_wikidata`: the latest figure Wikidata gives, with its year in `ano_da_populacao_wikidata`. Years differ from row to row, and it is not a census: for Brazil, IBGE publishes the official figures.
- In the states file, `capital` is empty where the sources disagree or give none, and `fonte_da_capital` says whether it came from Wikidata or GeoNames. `biomas` lists every biome any part of a Brazilian state lies in, in alphabetical order, not by area.

## Citing

Ready-made credit lines (in Portuguese, as most readers of these files need them):

- Wikipedia: "Fonte: Wikimedia Foundation (visualizações de páginas), via Panorama."
- News: "Fonte: GDELT Project (https://www.gdeltproject.org/), via Panorama." GDELT's terms require this credit.
- Exchange rates: "Fonte: Banco Central do Brasil, PTAX (fechamento)." The selling rate (`cotacao_venda`) is the one usually quoted.
- Area codes: "Fonte: Anatel, Códigos Nacionais."
- Countries, states and cities: "Fonte: GeoNames (CC BY 4.0) e Natural Earth." With the Wikidata columns (population, capitals in Portuguese, demonyms): "Fonte: GeoNames (CC BY 4.0), Natural Earth e Wikidata."

You may use the data in commercial work. Publishing a chart, a table in an article or a figure needs only the credit. The PTAX data is under the Open Database License: its share-alike rule applies only when you redistribute the database itself, changed or not, not to a chart or a price you work out from it. Each [dataset page](/docs/datasets/) gives the full source, license and attribution text.
