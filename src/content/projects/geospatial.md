---
title: "Geospatial Urban Analysis"
summary: "Combined population, OpenStreetMap, and weather data to explore urban accessibility and context in Nairobi."
track: ["data", "ml"]
stack: ["Python", "WorldPop", "OpenStreetMap", "Open-Meteo", "Geospatial analysis"]
repo: "https://github.com/lakkireddymahakanth-eng/Geospatial-urban-analysis"
cover: "/images/projects/geospatial.svg"
metrics:
  - { label: "Verified result", value: "TODO: measure and verify" }
role: "Solo project."
featured: false
order: 12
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

Next: a reproducible data-download script, maps embedded in the README and an interactive web map, plus a smoke test on a small synthetic raster.
