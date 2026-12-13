---
title: "DSA Lakehouse Pipeline"
summary: "This project builds a production-style medallion pipeline for EU DSA Statements of Reasons: daily dumps are partitioned, validated and written as Parquet, trans"
track: ["data","ml","fullstack"]
stack: ["Python","DuckDB","dbt","Dagster","Parquet","Evidence","pytest"]
repo: "https://github.com/lakkireddymahakanth-eng/dsa-lakehouse-pipeline"
cover: "/images/projects/github-project.svg"
metrics:
  - { label: "Verified results", value: "TODO: not reported in the repository README" }
role: "Not specified in the repository README."
featured: false
order: 21
date: 2026-12-13
status: "evaluation"
---

<!-- generated-from-github: lakkireddymahakanth-eng/dsa-lakehouse-pipeline -->
<!-- source-readme-sha256: 9ac52fec70e69f20572a86aeb5c01f8d7f5342f2e066101bc045ac12d7e69df2 -->
> Auto-generated draft from the public GitHub README. Check the repository for the latest implementation and results.

## Overview

This project builds a production-style medallion pipeline for EU DSA Statements of Reasons: daily dumps are partitioned, validated and written as Parquet, transformed with dbt/DuckDB into a star schema, orchestrated with Dagster, and exposed through Evidence.

## Documented implementation

The Dagster UI will be available at http://localhost:3000 . Raw daily data is downloaded from the official DSA Transparency Database: - Download page: https://transparency.dsa.ec.europa.eu/explore-data/download - Pre-processed global full Parquet ZIP pattern: https://d3vax7phxnku8l.cloudfront.net/raw/pqt/data/tdb data/global full/daily dumps chunked/sor-global-YYYY-MM-DD-full.parquet.zip The exact URL and format rationale are documented in docs/DECISIONS.md.

## Results and limitations

No independently verified performance result is added by this sync. Refer to the repository README and linked evaluation artifacts for current status.

[View the source repository](https://github.com/lakkireddymahakanth-eng/dsa-lakehouse-pipeline).
