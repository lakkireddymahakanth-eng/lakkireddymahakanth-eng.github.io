---
title: "Geospatial Urban Analysis"
summary: "Combined population, OpenStreetMap, and weather data to explore urban accessibility and context in Nairobi."
track: ["data", "ml"]
stack: ["Python", "WorldPop", "OpenStreetMap", "Open-Meteo", "Geospatial analysis"]
repo: "https://github.com/lakkireddymahakanth-eng/Geospatial-urban-analysis"
cover: "/images/projects/geospatial.svg"
metrics:
  - { label: "Verified result", value: "TODO: measure and verify" }
role: "Analysis project; the supplied notes do not include measured findings."
featured: false
order: 7
date: 2026-12-13
status: "active"
---

## The problem

Urban analysis often needs several layers of context. This project brings together WorldPop population rasters, OpenStreetMap features, and Open-Meteo weather data for a Nairobi-focused analysis.

## Data flow

```mermaid
flowchart LR
  Pop[WorldPop raster] --> Align[Spatial processing]
  OSM[OpenStreetMap features] --> Align
  Weather[Open-Meteo weather] --> Align
  Align --> Maps[Maps and plots]
```

## Reproducibility and next steps

The project notes call for a data download script and output maps embedded in the repository README. No quantitative findings are available in the materials provided for this site. A synthetic raster smoke test and a reproducible data-download path would make the analysis easier to verify.
