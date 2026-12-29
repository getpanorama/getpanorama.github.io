---
title: Spreadsheet columns
description: What each column of the Panorama spreadsheets means, with an example.
editUrl: false
---

Every column of the spreadsheets attached to each release, in file order, with an example from a real row. How to download and open the files is in [Spreadsheets and newsrooms](/docs/start/sheets/). Numbers use a decimal comma; dates are `YYYY-MM-DD`; an empty cell means the source has no value, never zero.

Most files end with `fonte` or `fonte_dados` (who to credit) and `snapshot_importado_em` (when Panorama took the data from the source, in UTC). They are left out of the tables below.

### paises-e-territorios.csv

One row per country or territory (250).

| Column | What it is | Example |
|---|---|---|
| `nome` | Name in Portuguese | Brasil |
| `nome_em_ingles` | Name in English | Brazil |
| `codigo_iso2` | Two-letter ISO code, the most common way to identify a country | BR |
| `codigo_iso3` | Three-letter ISO code | BRA |
| `bandeira_emoji` | Flag as an emoji | 🇧🇷 |
| `capital` | Capital, in English and without accents, as GeoNames spells it | Brasilia |
| `continente` | Continent | América do Sul |
| `moedas` | Currencies, in Portuguese | Real brasileiro |
| `idiomas` | Languages spoken, in Portuguese; GeoNames lists languages spoken by part of the population, not only official ones | português, espanhol, inglês, francês |
| `ddi_sem_mais` | International dialing codes, without the plus sign; a country can have several | 55 (Jamaica: 1 876, 1 658) |
| `dominio_internet` | Internet domain | .br |
| `area_km2` | Area in square kilometers | 8511965 |
| `fusos_horarios` | Time zones (IANA names) | America/Sao_Paulo, … |
| `codigos_de_moeda` | ISO currency codes | BRL |
| `codigos_de_idioma` | Language codes, same order as `idiomas` | pt-BR, es, en, fr |
| `codigo_iso_numerico` | Three-digit ISO number, with its leading zeros | 076 |
| `formato_codigo_postal` | Postal code format: `#` is a digit, `@` a letter | #####-### |
| `padrao_codigo_postal` | The same format as a regular expression, for programs | ^(?:\d{5}-\d{3})$ |
| `caminho_imagem_bandeira` | Path of the flag image inside the npm package | flags/br.svg |
| `id` | Panorama's permanent ID for the country | panorama:global:country:cef00b15-… |

### estados-e-provincias.csv

One row per state, province or region, the first level below the country (3,803).

| Column | What it is | Example |
|---|---|---|
| `codigo_geonames` | GeoNames code: country, dot, `codigo_regional_1` | BR.01 |
| `codigo_pais` | Two-letter ISO code of the country | BR |
| `id_pais_panorama` | Panorama's ID for the country | panorama:global:country:cef00b15-… |
| `codigo_regional_1` | GeoNames' number for the state; not the IBGE number (use `codigo_uf`) | 01 |
| `codigo_iso_3166_2` | ISO code of the state, from Wikidata; empty where there is none | BR-AC |
| `nome` | Name | Acre |
| `nome_sem_acentos` | Name without accents | Acre |
| `id_geonames` | GeoNames ID of the state | 3665474 |
| `sigla_uf` | Brazil only: state abbreviation | AC |
| `codigo_uf` | Brazil only: state number IBGE uses, for joining with IBGE tables | 12 |

### lugares-povoados-do-mundo.csv

One row per populated place in GeoNames: cities and towns over 1,000 people, division seats, and their districts and neighborhoods (172,388). Places are not municipalities: a municipality can have several rows.

| Column | What it is | Example |
|---|---|---|
| `id_panorama` | Panorama's permanent ID for the place | panorama:global:place:geonames:6316295 |
| `id_geonames` | GeoNames ID | 6316295 |
| `nome` | Name, as GeoNames records it (English where there is one: Munich, Lisbon) | Abadia de Goiás |
| `nome_sem_acentos` | Name without accents | Abadia de Goias |
| `codigo_pais` | Two-letter ISO code of the country | BR |
| `codigo_regional_1` | GeoNames' number for the state; not the IBGE number (use `codigo_uf`) | 29 |
| `divisao_regional_1` | State name | Goiás |
| `codigo_regional_2` | Second-level code; in Brazil, the 7-digit IBGE municipality code | 5200050 |
| `divisao_regional_2` | Second-level name; in Brazil, the municipality | Abadia de Goiás |
| `latitude` | Latitude in degrees | -16,75722 |
| `longitude` | Longitude in degrees | -49,4375 |
| `tipo_geonames` | Kind of place: `PPL` a place, `PPLC` a capital, `PPLA` to `PPLA4` division seats, `PPLX` a district or neighborhood inside a city | PPL |
| `populacao_informada_pela_fonte_ano_varia` | Population GeoNames gives; its year varies by place, and it is not a census | 19128 |
| `fuso_horario` | Time zone (IANA name) | America/Sao_Paulo |
| `data_atualizacao_geonames` | When GeoNames last edited the record (any field, not the population date) | 2025-06-12 |
| `sigla_uf` | Brazil only: state abbreviation | GO |
| `codigo_uf` | Brazil only: state number IBGE uses | 52 |

### ddd-por-estado.csv

One row per Brazilian area code (67), from Anatel.

| Column | What it is | Example |
|---|---|---|
| `ddd` | Area code | 61 |
| `codigos_iso_3166_2` | ISO codes of the states the area code covers, the main one first | BR-DF, BR-GO |
| `ufs` | State abbreviations, same order | DF, GO |
| `estados` | State names, same order | Distrito Federal, Goiás |
| `municipios_por_estado` | Municipalities with this area code in each state, same order | 1, 12 |
| `municipios_no_ddd` | Municipalities with this area code in total | 13 |
| `arquivo_da_fonte_atualizado_em` | When Anatel last updated its file | 2019-04-09T16:41:52.000Z |

### cotacoes-ptax-banco-central.csv and cotacoes-ptax-historico.csv

PTAX closing exchange rates from the Central Bank of Brazil, for 10 currencies: the latest day (10 rows) and every business day of the last year (about 2,500 rows). Filter `moeda` for one currency.

| Column | What it is | Example |
|---|---|---|
| `moeda` | Currency code | USD |
| `moeda_de_referencia` | Currency of the rate: always reais | BRL |
| `data_referencia` | Day of the rate; no rows on weekends or Brazilian holidays | 2026-12-24 |
| `cotacao_compra` | Buying rate, in reais per 1 unit of the currency | 5,6772 |
| `cotacao_venda` | Selling rate, the one usually quoted | 5,6779 |
| `data_e_hora_do_boletim` | When the Central Bank published it, Brasília time | 2026-12-24 11:08:38.123437 |
| `tipo_de_boletim` | Kind of bulletin: the closing rate | Fechamento |

### em-alta-na-wikipedia.csv

The most read Wikipedia articles of the week, per language edition and per country of the readers.

| Column | What it is | Example |
|---|---|---|
| `id_registro` | Row ID: list, language or country, position | language:pt:7 |
| `lista` | `por idioma` (one language edition, any country) or `por pais` (readers in one country, any edition) | por idioma |
| `idioma_da_wikipedia` | Language edition | pt |
| `codigo_pais_iso2` | Country of the readers, in `por pais` lists | DZ |
| `pais` | Country name, in `por pais` lists | Argélia |
| `id_pais_panorama` | Panorama's ID for that country | panorama:global:country:… |
| `posicao` | Rank in the list | 7 |
| `titulo` | Article title | Brasil |
| `link` | Link to the article | https://pt.wikipedia.org/wiki/Brasil |
| `visualizacoes_no_ranking` | Views in the week as the ranking gives them; rounded in `por pais` lists | 20876 |
| `visualizacoes_exatas_4_semanas_antes` to `visualizacoes_exatas_1_semana_antes` | Exact views in each of the four weeks before; empty in `por pais` lists | 24028 |
| `visualizacoes_exatas_na_semana` | Exact views in the week; empty in `por pais` lists | 20876 |
| `vezes_o_normal` | The week divided by the average of the four before: `3` is three times the usual; empty in `por pais` lists | 0,89 |
| `base_pequena` | `sim` when the usual week was too small (under 1,000 views) for `vezes_o_normal` to mean much, or one of the weeks before had none; empty in `por pais` lists | não |
| `semana_inicio` | First day of the week (Monday, UTC) | 2026-12-14 |
| `semana_fim` | Last day of the week (Sunday, UTC) | 2026-12-20 |

### atencao-do-noticiario-por-pais.csv

How much the world's news covered each country in the week, from GDELT (233 rows).

| Column | What it is | Example |
|---|---|---|
| `codigo_pais_iso2` | Country | BR |
| `pais` | Country name | Brasil |
| `id_pais_panorama` | Panorama's ID for the country | panorama:global:country:cef00b15-… |
| `eventos_noticiados` | News events GDELT recorded about the country | 2884 |
| `tom_medio` | Average tone of the articles, from -10 (negative) to +10 (positive) | -1,07 |
| `artigos_4_semanas_antes` to `artigos_1_semana_antes` | Articles in each of the four weeks before | 20968 |
| `artigos_na_semana` | Articles in the week | 30876 |
| `vezes_o_normal` | The week divided by the average of the four before | 1,91 |
| `base_pequena` | `sim` when the usual week had under 1,000 articles, or one of the weeks before had none | não |
| `semana_inicio` | First day of the week | 2026-12-14 |
| `semana_fim` | Last day of the week | 2026-12-20 |

### populacao-regional-europeia.csv

Population of European regions (NUTS 3) on 1 January, from Eurostat (1,338 rows).

| Column | What it is | Example |
|---|---|---|
| `codigo_regiao_nuts` | Eurostat region code | AL011 |
| `nome_da_regiao` | Region name, in the local language | Dibër |
| `codigo_pais_nuts` | Country as Eurostat writes it (Greece is `EL`) | AL |
| `codigo_pais_iso2` | Two-letter ISO code of the country | AL |
| `id_pais_panorama` | Panorama's ID for the country | panorama:global:country:6d54648a-… |
| `nivel_nuts` | Region level: always 3 | 3 |
| `ano_referencia` | Year of the count | 2025 |
| `populacao_em_1_de_janeiro_pessoas` | People living there on 1 January | 104624 |
| `status_da_observacao_eurostat` | Eurostat's flag: `p` provisional, `e` estimated, empty when final | p |
| `alteracoes_feitas` | What Panorama changed from Eurostat's table, as its licence asks | Adapted by Panorama: … |
| `aviso_de_responsabilidade` | Eurostat's disclaimer, as its licence asks | This adapted snapshot … |
