---
title: Python and other languages
description: Read Panorama's JSON and CSV files from any language.
editUrl: false
---

Panorama has no Python SDK, and it does not need one: the data are plain files.

## CSV, from the release

Download the spreadsheets from the [latest release](https://github.com/getpanorama/panorama/releases/latest), under *Assets*. With pandas:

```python
import pandas as pd

countries = pd.read_csv("paises-e-territorios.csv", sep=";", decimal=",", encoding="utf-8-sig")
brazil = countries.loc[countries["codigo_iso2"] == "BR"]
print(brazil[["nome", "capital", "idiomas", "moedas"]])
```

## JSON, from the package

After `npm install @getpanorama/data`, the records are in `node_modules/@getpanorama/data/dist-public/datasets/`, one folder per dataset with its `manifest.json`. Every dataset has a JSON Schema 2020-12 in `dist-public/schemas/`, and [each dataset page](/docs/datasets/) lists its fields.

The [API reference](/docs/api/#reading-the-data-files-directly) explains the compact format of the place files.
