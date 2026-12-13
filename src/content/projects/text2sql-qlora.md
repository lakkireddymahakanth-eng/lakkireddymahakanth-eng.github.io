---
title: "Text"
summary: "This project prepares and evaluates a small instruction model that translates English questions into executable DuckDB SQL for the DSA Lakehouse gold star schem"
track: ["data","ml"]
stack: ["Python","DuckDB","SQLGlot"]
repo: "https://github.com/lakkireddymahakanth-eng/text2sql-qlora"
cover: "/images/projects/github-project.svg"
metrics:
  - { label: "Verified results", value: "TODO: not reported in the repository README" }
role: "Not specified in the repository README."
featured: false
order: 20
date: 2026-12-13
status: "evaluation"
---

<!-- generated-from-github: lakkireddymahakanth-eng/text2sql-qlora -->
<!-- source-readme-sha256: 0 -->
> Auto-generated draft from the public GitHub README. Check the repository for the latest implementation and results.

## Overview

This project prepares and evaluates a small instruction model that translates English questions into executable DuckDB SQL for the DSA Lakehouse gold star schema. It includes a synthetic warehouse, template-only dataset generation, execution validation, held-out test splitting, an execution-accuracy harness, and a free-GPU training notebook.

## Documented implementation

The base and tuned metrics are deliberately not claimed until model runs complete. Train or evaluate with the optional extras: The fixture mirrors the P1 gold tables: - dim platform - dim category - dim date - fct moderation decision - agg daily platform category - agg automation rate

## Results and limitations

No independently verified performance result is added by this sync. Refer to the repository README and linked evaluation artifacts for current status.

[View the source repository](https://github.com/lakkireddymahakanth-eng/text2sql-qlora).
