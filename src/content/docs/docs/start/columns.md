---
title: Spreadsheet columns
description: What each column of the Panorama spreadsheets means, with an example.
editUrl: false
---

Every column of the [spreadsheets](/docs/start/sheets/), in file order, with a real example. Decimal comma; dates `YYYY-MM-DD`; an empty cell means no value, never zero.

Not listed: `fonte` or `fonte_dados` (who to credit) and `snapshot_importado_em` (when Panorama took the data, UTC), at the end of most files.

### paises-e-territorios.csv

One row per country or territory (250). From `capital_em_portugues` to `id_wikidata`, the source is Wikidata; from `regiao_onu` on, Unicode CLDR.

- **`nome`**: Name in Portuguese\
  Example: Brasil
- **`nome_em_ingles`**: Name in English\
  Example: Brazil
- **`codigo_iso2`**: Two-letter ISO code, the most common way to identify a country\
  Example: BR
- **`codigo_iso3`**: Three-letter ISO code\
  Example: BRA
- **`bandeira_emoji`**: Flag as an emoji\
  Example: 🇧🇷
- **`capital`**: Capital, in English and without accents, as GeoNames spells it\
  Example: Brasilia
- **`continente`**: Continent\
  Example: América do Sul
- **`moedas`**: Currencies, in Portuguese\
  Example: Real brasileiro
- **`idiomas`**: Languages spoken, in Portuguese; GeoNames lists languages spoken by part of the population, not only official ones (see `idiomas_oficiais`)\
  Example: português, espanhol, inglês, francês
- **`ddi_sem_mais`**: International dialing codes, without the plus sign; a country can have several\
  Example: 55 (Jamaica: 1 876, 1 658)
- **`dominio_internet`**: Internet domain\
  Example: .br
- **`area_km2`**: Area in square kilometers\
  Example: 8511965
- **`fusos_horarios`**: Time zones, standard names\
  Example: America/Noronha, America/Belem, …
- **`quantidade_de_fusos_horarios`**: How many IANA zone names `fusos_horarios` lists (not time zones: see `quantidade_de_fusos_utc`)\
  Example: 16
- **`vizinhos`**: Countries it shares a land border with, in Portuguese\
  Example: Argentina, Bolívia, Colômbia, …
- **`codigos_dos_vizinhos`**: Two-letter ISO codes of the neighbors, same order\
  Example: AR, BO, CO, …
- **`quantidade_de_vizinhos`**: How many land neighbors\
  Example: 10
- **`codigos_de_moeda`**: ISO currency codes\
  Example: BRL
- **`codigos_de_idioma`**: Language codes, same order as `idiomas`\
  Example: pt-BR, es, en, fr
- **`codigo_iso_numerico`**: Three-digit ISO number, with its leading zeros\
  Example: 076
- **`formato_codigo_postal`**: Postal code format: `#` is a digit, `@` a letter\
  Example: #####-###
- **`padrao_codigo_postal`**: The same format as a regular expression, for programs\
  Example: ^(?:\d{5}-\d{3})$
- **`caminho_imagem_bandeira`**: Path of the flag image inside the npm package\
  Example: flags/br.svg
- **`id_geonames`**: GeoNames ID of the country\
  Example: 3469034
- **`id`**: Panorama's permanent ID for the country\
  Example: panorama:global:country:cef00b15-…
- **`capital_em_portugues`**: Capital in Portuguese, with accents; several where a country has more than one\
  Example: Brasília
- **`gentilico`**: What its people are called, in Portuguese\
  Example: brasileiro
- **`idiomas_oficiais`**: Official languages, in Portuguese; in English where Portuguese has no name, and as the code where neither has one\
  Example: português
- **`codigos_idiomas_oficiais`**: ISO codes of the official languages, same order\
  Example: pt
- **`mao_de_direcao`**: Side of the road traffic drives on: `direita` or `esquerda`\
  Example: direita
- **`sem_saida_para_o_mar`**: `sim` when the country has no coast (landlocked)\
  Example: não
- **`ponto_mais_alto`**: Highest point\
  Example: Pico da Neblina
- **`altitude_do_ponto_mais_alto_m`**: Its elevation, in meters\
  Example: 2994
- **`populacao_wikidata`**: Latest population Wikidata gives; not a census, and not the UN or World Bank figure\
  Example: 214211951
- **`ano_da_populacao_wikidata`**: Year of that population; it varies from country to country\
  Example: 2026
- **`id_wikidata`**: Wikidata ID of the country\
  Example: Q155
- **`regiao_onu`**: UN region (Africa, Americas, Asia, Europe, Oceania), in English\
  Example: Americas
- **`sub_regiao_onu`**: UN subregion, in English\
  Example: South America
- **`codigo_regiao_onu`**: UN M49 code of the region; import it as text to keep the zeros\
  Example: 019
- **`codigo_sub_regiao_onu`**: UN M49 code of the subregion\
  Example: 005
- **`locale_provavel`**: The most likely language and region code, for software\
  Example: pt-BR
- **`primeiro_dia_da_semana`**: Day calendars usually start the week on\
  Example: domingo
- **`fim_de_semana`**: Weekend days\
  Example: sábado, domingo
- **`relogio`**: Usual clock, 12 or 24 hours\
  Example: 24 horas
- **`sistema_de_medidas`**: métrico, americano or britânico\
  Example: métrico
- **`unidade_de_temperatura`**: Celsius or Fahrenheit\
  Example: Celsius
- **`tamanho_do_papel`**: A4 or Carta (US Letter)\
  Example: A4
- **`casas_decimais_da_moeda`**: Decimal places of each currency\
  Example: BRL 2
- **`fusos_utc`**: The country's time zones as people count them: its distinct standard-time UTC offsets\
  Example: UTC-05:00, UTC-04:00, UTC-03:00, UTC-02:00
- **`quantidade_de_fusos_utc`**: How many offsets `fusos_utc` lists\
  Example: 4

Wikidata columns are empty where Wikidata has no value or conflicting ones (`capital_em_portugues` is empty for 14, Hong Kong and Norway among them). Population years differ: compare with care.

### estados-e-provincias.csv

One row per state, province or region (3,803). From `gentilico` to `id_wikidata`, the sources are Wikidata and the Natural Earth map.

- **`codigo_geonames`**: GeoNames code: country, dot, `codigo_regional_1`\
  Example: BR.14
- **`codigo_pais`**: Two-letter ISO code of the country\
  Example: BR
- **`id_pais_panorama`**: Panorama's ID for the country\
  Example: panorama:global:country:cef00b15-…
- **`codigo_regional_1`**: GeoNames' number for the state; not the IBGE number (use `codigo_uf`)\
  Example: 14
- **`codigo_iso_3166_2`**: ISO code of the state, from Wikidata; empty where there is none\
  Example: BR-MT
- **`nome`**: Name, as GeoNames records it\
  Example: Mato Grosso
- **`nome_sem_acentos`**: Name without accents\
  Example: Mato Grosso
- **`id_geonames`**: GeoNames ID of the state\
  Example: 3457419
- **`sigla_uf`**: Brazil only: state abbreviation\
  Example: MT
- **`codigo_uf`**: Brazil only: state number IBGE uses, for joining with IBGE tables\
  Example: 51
- **`regiao`**: Brazil only: region (Norte, Nordeste, Sudeste, Sul, Centro-Oeste), the first digit of `codigo_uf`\
  Example: Centro-Oeste
- **`nome_em_portugues`**: Name in Portuguese, from Wikidata\
  Example: Mato Grosso
- **`capital`**: Capital: Wikidata's, or else the seat GeoNames marks; empty where the sources give none or disagree\
  Example: Cuiabá
- **`fonte_da_capital`**: Where `capital` comes from: `Wikidata` or `GeoNames`\
  Example: Wikidata
- **`tem_a_capital_do_pais`**: `sim` when the country's capital lies in it\
  Example: não
- **`fusos_horarios`**: Time zones of its places, most used first\
  Example: America/Cuiaba, America/Sao_Paulo
- **`quantidade_de_fusos_horarios`**: How many IANA zone names `fusos_horarios` lists (not time zones: see `quantidade_de_fusos_utc`)\
  Example: 2
- **`ddds`**: Brazil only: area codes (DDD), from Anatel\
  Example: 65, 66
- **`quantidade_de_ddds`**: Brazil only: how many area codes\
  Example: 2
- **`municipios_com_ddd_segundo_a_anatel`**: Brazil only: municipalities in Anatel's area code file\
  Example: 139
- **`gentilico`**: What its people are called, in Portuguese\
  Example: mato-grossense
- **`estados_vizinhos`**: Bordering states of the same country\
  Example: Amazonas, Mato Grosso do Sul, Pará, …
- **`quantidade_de_estados_vizinhos`**: How many bordering states\
  Example: 6
- **`codigos_dos_estados_vizinhos`**: Their GeoNames codes, same order\
  Example: BR.04, BR.11, BR.16, …
- **`fonte_dos_vizinhos`**: Where the neighbors come from: `Wikidata` where its border list is complete for the country, otherwise `Natural Earth` (the map)\
  Example: Wikidata
- **`vizinhos_em_outros_paises`**: Bordering states or provinces of other countries, with the country, from the map\
  Example: Santa Cruz (Bolívia)
- **`quantidade_de_vizinhos_em_outros_paises`**: How many of those\
  Example: 1
- **`litoraneo`**: `sim` when it has a coast (at least 1 km on the map)\
  Example: não
- **`area_km2`**: Area in square kilometers, from Wikidata\
  Example: 903208,03
- **`populacao_wikidata`**: Latest population Wikidata gives; not a census\
  Example: 3950330
- **`ano_da_populacao_wikidata`**: Year of that population; it varies from state to state\
  Example: 2026
- **`id_wikidata`**: Wikidata ID of the state\
  Example: Q42824
- **`biomas`**: Brazil only: biomes any part of the state lies in, in alphabetical order (not by area)\
  Example: Amazônia, Cerrado, Pantanal
- **`quantidade_de_biomas`**: Brazil only: how many biomes\
  Example: 3

Biomes were compiled by hand from the official 2019 biome map. Limits: `capital` is empty for 171 rows; population years vary; and a place GeoNames puts in the wrong time zone adds it to `fusos_horarios` (Mato Grosso's `America/Sao_Paulo` comes from 2 of its 158 places).

### estados-do-brasil.csv

Brazil's 27 states, one row each, by abbreviation: the same facts as the Brazilian rows of `estados-e-provincias.csv`, without the filter and the technical columns.

- **`sigla_uf`**: State abbreviation\
  Example: BA
- **`nome`**: State name\
  Example: Bahia
- **`codigo_uf`**: State number IBGE uses: join IBGE tables on it\
  Example: 29
- **`codigo_iso_3166_2`**: ISO code\
  Example: BR-BA
- **`regiao`**: Region\
  Example: Nordeste
- **`capital`**: Capital, in Portuguese\
  Example: Salvador
- **`ddds`**: Area codes used in the state\
  Example: 71, 73, 74, 75, 77
- **`quantidade_de_ddds`**: How many\
  Example: 5
- **`biomas`**: Biomes, alphabetical, not by area\
  Example: Caatinga, Cerrado, Mata Atlântica
- **`gentilico`**: Demonym\
  Example: baiano
- **`estados_vizinhos`**: Neighboring states\
  Example: Alagoas, Espírito Santo, Goiás, …
- **`litoraneo`**: `sim` if it has a coast\
  Example: sim
- **`area_km2`**: Area in km², from Wikidata; can differ from IBGE's current figure\
  Example: 565733
- **`populacao_wikidata`**: Population, Wikidata's latest figure (mostly IBGE's 2022 census)\
  Example: 14141626
- **`ano_da_populacao_wikidata`**: Year of that figure\
  Example: 2022
- **`fusos_horarios`**: Time zones, most used first\
  Example: America/Bahia
- **`codigo_geonames`**: GeoNames code, to join the places file\
  Example: BR.05
- **`id_wikidata`**: Wikidata item\
  Example: Q40430

### lugares-povoados-do-mundo.csv

One row per place (172,388): cities and towns over 1,000 people, state and district capitals, and their neighborhoods. A municipality can have several rows.

- **`id_panorama`**: Panorama's permanent ID for the place\
  Example: panorama:global:place:geonames:6316295
- **`id_geonames`**: GeoNames ID\
  Example: 6316295
- **`nome`**: Name, as GeoNames records it (English where there is one: Munich, Lisbon)\
  Example: Abadia de Goiás
- **`nome_sem_acentos`**: Name without accents\
  Example: Abadia de Goias
- **`codigo_pais`**: Two-letter ISO code of the country\
  Example: BR
- **`codigo_regional_1`**: GeoNames' number for the state; not the IBGE number (use `codigo_uf`)\
  Example: 29
- **`divisao_regional_1`**: State name\
  Example: Goiás
- **`codigo_regional_2`**: Second-level code; in Brazil, the 7-digit IBGE municipality code\
  Example: 5200050
- **`divisao_regional_2`**: Second-level name; in Brazil, the municipality\
  Example: Abadia de Goiás
- **`latitude`**: Latitude in degrees\
  Example: -16,75722
- **`longitude`**: Longitude in degrees\
  Example: -49,4375
- **`tipo_geonames`**: Kind of place: `PPL` a place, `PPLC` a capital, `PPLA` to `PPLA4` seats of states and districts, `PPLX` a district or neighborhood inside a city\
  Example: PPL
- **`populacao_informada_pela_fonte_ano_varia`**: Population GeoNames gives; its year varies by place, and it is not a census\
  Example: 19128
- **`fuso_horario`**: Time zone\
  Example: America/Sao_Paulo
- **`data_atualizacao_geonames`**: When GeoNames last edited the record (any field, not the population date)\
  Example: 2025-06-12
- **`sigla_uf`**: Brazil only: state abbreviation\
  Example: GO
- **`codigo_uf`**: Brazil only: state number IBGE uses\
  Example: 52
- **`parte_de_outro_lugar`**: `sim` for a neighborhood or district (`tipo_geonames` PPLX) whose people are already counted in its city; leave these rows out when adding up population\
  Example: não

### ddd-por-estado.csv

One row per Brazilian area code (67), from Anatel.

- **`ddd`**: Area code\
  Example: 61
- **`codigos_iso_3166_2`**: ISO codes of the states the area code covers, the main one first\
  Example: BR-DF, BR-GO
- **`ufs`**: State abbreviations, same order\
  Example: DF, GO
- **`estados`**: State names, same order\
  Example: Distrito Federal, Goiás
- **`municipios_por_estado`**: Municipalities with this area code in each state, same order\
  Example: 1, 12
- **`municipios_no_ddd`**: Municipalities with this area code in total\
  Example: 13
- **`arquivo_da_fonte_atualizado_em`**: When Anatel last updated its file\
  Example: 2019-04-09T16:41:52.000Z

### ddd-por-estado-longo.csv

The same area codes, one row per code and state (about 70 rows): join on `sigla_uf` without losing codes shared by two states, such as 61 (Distrito Federal and Goiás).

- **`ddd`**: Area code\
  Example: 61
- **`codigo_iso_3166_2`**: ISO code of the state\
  Example: BR-DF
- **`sigla_uf`**: State abbreviation\
  Example: DF
- **`estado`**: State name\
  Example: Distrito Federal
- **`municipios_do_estado_no_ddd`**: Municipalities of this state with this area code\
  Example: 1
- **`ddd_de_varios_estados`**: `sim` when the code covers more than one state\
  Example: sim
- **`arquivo_da_fonte_atualizado_em`**: When Anatel last updated its file\
  Example: 2019-04-09T16:41:52.000Z

### cotacoes-ptax-banco-central.csv and cotacoes-ptax-historico.csv

Central Bank of Brazil closing rates (PTAX), 10 currencies: latest day (10 rows) and the last year (about 2,500 rows). Filter `moeda` for one currency.

- **`moeda`**: Currency code\
  Example: USD
- **`moeda_de_referencia`**: Currency of the rate: always reais\
  Example: BRL
- **`data_referencia`**: Day of the rate; no rows on weekends or Brazilian holidays\
  Example: 2026-12-24
- **`cotacao_compra`**: Buying rate, in reais per 1 unit of the currency\
  Example: 5,6772
- **`cotacao_venda`**: Selling rate, the one usually quoted\
  Example: 5,6779
- **`data_e_hora_do_boletim`**: When the Central Bank published it, Brasília time\
  Example: 2026-12-24 11:08:38.123437
- **`tipo_de_boletim`**: Kind of bulletin: the closing rate\
  Example: Fechamento

### em-alta-na-wikipedia.csv

The most read Wikipedia articles of the week, per language edition and per country of the readers.

- **`id_registro`**: Row ID: list, language or country, position\
  Example: language:pt:7
- **`lista`**: `por idioma` (one language edition, any country) or `por país` (readers in one country, any edition)\
  Example: por idioma
- **`idioma_da_wikipedia`**: Language edition\
  Example: pt
- **`codigo_pais_iso2`**: Country of the readers, in `por país` lists\
  Example: DZ
- **`pais`**: Country name, in `por país` lists\
  Example: Argélia
- **`id_pais_panorama`**: Panorama's ID for that country\
  Example: panorama:global:country:…
- **`posicao`**: Rank in the list\
  Example: 7
- **`titulo`**: Article title\
  Example: Brasil
- **`link`**: Link to the article\
  Example: https://pt.wikipedia.org/wiki/Brasil
- **`visualizacoes_no_ranking`**: Views in the week as the ranking gives them; rounded in `por país` lists\
  Example: 20876
- **`visualizacoes_exatas_4_semanas_antes` to `visualizacoes_exatas_1_semana_antes`**: Exact views in each of the four weeks before; empty in `por país` lists\
  Example: 24028
- **`visualizacoes_exatas_na_semana`**: Exact views in the week; empty in `por país` lists\
  Example: 20876
- **`vezes_o_normal`**: The week divided by the average of the four before: `3` is three times the usual; empty in `por país` lists and where `base_pequena` is `sim`\
  Example: 0,89
- **`base_pequena`**: `sim` when the usual week was too small (under 1,000 views) for `vezes_o_normal` to mean much, or one of the weeks before had none; empty in `por país` lists\
  Example: não
- **`semana_inicio`**: First day of the week (Monday, UTC)\
  Example: 2026-12-14
- **`semana_fim`**: Last day of the week (Sunday, UTC)\
  Example: 2026-12-20

### atencao-do-noticiario-por-pais.csv

How much the world's news covered each country in the week, from GDELT (233 rows).

- **`codigo_pais_iso2`**: Country\
  Example: BR
- **`pais`**: Country name\
  Example: Brasil
- **`id_pais_panorama`**: Panorama's ID for the country\
  Example: panorama:global:country:cef00b15-…
- **`eventos_noticiados`**: News events GDELT recorded about the country\
  Example: 2884
- **`tom_medio`**: Average tone of the articles, from -10 (negative) to +10 (positive)\
  Example: -1,07
- **`artigos_4_semanas_antes` to `artigos_1_semana_antes`**: Articles in each of the four weeks before\
  Example: 20968
- **`artigos_na_semana`**: Articles in the week\
  Example: 30876
- **`vezes_o_normal`**: The week divided by the average of the four before\
  Example: 1,91
- **`base_pequena`**: `sim` when the usual week had under 1,000 articles, or one of the weeks before had none\
  Example: não
- **`semana_inicio`**: First day of the week\
  Example: 2026-12-14
- **`semana_fim`**: Last day of the week\
  Example: 2026-12-20

### populacao-regional-europeia.csv

Population of European regions (NUTS 3) on 1 January, from Eurostat (1,338 rows).

- **`codigo_regiao_nuts`**: Eurostat region code\
  Example: AL011
- **`nome_da_regiao`**: Region name, in the local language\
  Example: Dibër
- **`codigo_pais_nuts`**: Country as Eurostat writes it (Greece is `EL`)\
  Example: AL
- **`codigo_pais_iso2`**: Two-letter ISO code of the country\
  Example: AL
- **`id_pais_panorama`**: Panorama's ID for the country\
  Example: panorama:global:country:6d54648a-…
- **`nivel_nuts`**: Region level: always 3\
  Example: 3
- **`ano_referencia`**: Year of the count\
  Example: 2025
- **`populacao_em_1_de_janeiro_pessoas`**: People living there on 1 January\
  Example: 104624
- **`status_da_observacao_eurostat`**: Eurostat's flag: `p` provisional, `e` estimated, empty when final\
  Example: p
- **`alteracoes_feitas`**: What Panorama changed from Eurostat's table, as its licence asks\
  Example: Adapted by Panorama: …
- **`aviso_de_responsabilidade`**: Eurostat's disclaimer, as its licence asks\
  Example: This adapted snapshot …
