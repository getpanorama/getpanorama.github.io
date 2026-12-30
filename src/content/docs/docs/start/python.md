---
title: Python and other languages
description: Read Panorama's JSON and CSV files from any language.
editUrl: false
---

No Python package needed: the data are plain files.

## CSV

Download from the [latest release](https://github.com/getpanorama/panorama/releases/latest), under *Assets*.

```python
import pandas as pd

countries = pd.read_csv("paises-e-territorios.csv", sep=";", decimal=",", encoding="utf-8-sig")
print(countries.loc[countries["codigo_iso2"] == "BR", ["nome", "capital", "moedas"]])
```

## JSON

After `npm install @getpanorama/data`, the files are in `node_modules/@getpanorama/data/dist-public/datasets/`, one folder per dataset. Schemas (field definitions) are in `dist-public/schemas/`, and each [dataset page](/docs/datasets/) lists the fields. Place files use a compact format: see the [API reference](/docs/api/#reading-the-data-files-directly).
