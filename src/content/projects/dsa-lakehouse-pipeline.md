---
title: "DSA Lakehouse Pipeline"
summary: "Batch medallion pipeline for EU Digital Services Act moderation data: Parquet bronze, dbt silver/gold star schema, Dagster orchestration."
track: ["data"]
stack: ["Python", "Dagster", "dbt", "DuckDB", "Parquet", "Evidence", "Terraform", "GitHub Actions"]
repo: "https://github.com/lakkireddymahakanth-eng/dsa-lakehouse-pipeline"
cover: "/images/projects/dsa-lakehouse-pipeline.svg"
metrics:
  - { label: "Bronze rows processed", value: "Not measured" }
  - { label: "7-day backfill runtime", value: "Not measured (real backfill pending)" }
  - { label: "dbt tests passing", value: "Not measured" }
role: "Solo project: source discovery, ingestion, storage, dbt modelling, orchestration, dashboard, IaC and CI."
featured: true
order: 2
date: 2026-12-20
status: "active"
---

## Problem

The EU DSA Transparency Database publishes millions of content-moderation "statements of reasons" as large daily dumps. They are hard to analyse raw: the schema is wide, and the dumps arrive daily and need backfills.

## What I built

A production-style medallion lakehouse:

- **Ingestion:** daily dumps are downloaded, validated and written as Hive-partitioned Parquet (`dt=YYYY-MM-DD/platform=global`), so a re-run replaces a partition idempotently. Invalid rows go to a rejected area instead of failing the run.
- **Transformation:** dbt on DuckDB builds silver models and a gold star schema (`fct_moderation_decision`, `dim_platform`, `dim_category`, `dim_date`, plus daily and automation-rate aggregates), with dbt tests as quality gates.
- **Orchestration:** Dagster daily partitions for explicit backfills and reruns.
- **Storage:** the same code runs on local disk or Cloudflare R2 (environment-selected backend). Terraform covers the infrastructure.
- **Serving:** an Evidence dashboard and dbt docs, plus a daily GitHub Actions run.

## Design decisions

DuckDB over a distributed engine, because the data fits a single node and costs €0. Partition-level replacement gives idempotent backfills. The gold schema also powers my [Ask the Data agent](/projects/ask-the-data-agent/) and the [text-to-SQL fine-tune](/projects/text2sql-qlora/).

## What the data shows

No findings are available yet because the real DSA backfill and dbt build have not run. The official 2026-12-19 dump advertises 2,691,692,130 bytes; the current CLI downloads the full archive before applying row or platform sampling.

## Limitations

This is currently an unmeasured real-data pipeline. A 7-day backfill, dbt quality results, idempotency counts, dashboard build and runtime remain pending. The local ingestion path is single-node and buffers each complete archive before sampling.
