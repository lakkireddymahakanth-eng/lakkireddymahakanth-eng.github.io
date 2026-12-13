---
title: "Ask the Data: Safe Text-to-SQL Agent"
summary: "Plain-English questions over a content-moderation warehouse, answered with validated read-only SQL, a chart and the row count."
track: ["ai", "data", "fullstack"]
stack: ["Python", "LLM agent", "SQLGlot", "DuckDB", "Gradio", "Groq", "pytest"]
repo: "https://github.com/lakkireddymahakanth-eng/ask-the-data-agent"
cover: "/images/projects/ask-the-data-agent.svg"
metrics:
  - { label: "SQL allowed per answer", value: "1 SELECT" }
  - { label: "Max agent retries", value: "4 steps" }
  - { label: "Monthly hosting cost", value: "€0" }
  - { label: "Execution accuracy", value: "TODO: run make eval and report" }
role: "Solo project: agent loop, SQL guard, schema retrieval, evaluation harness, UI and CI."
featured: true
order: 1
date: 2026-12-13
status: "evaluation"
---

## Problem

Analysts want answers from a warehouse without writing SQL, but letting an LLM run arbitrary SQL against data is a security and correctness risk.

## What I built

An agent that turns a question into SQL over the gold star schema from my [DSA lakehouse pipeline](/projects/dsa-lakehouse-pipeline/), checks it, runs it read-only and returns the answer with the SQL, a chart and the row count.

- **Schema retrieval:** only the relevant tables and columns go into the prompt.
- **SQL guard:** SQLGlot parses the query and allows exactly one `SELECT`/`WITH` statement over allow-listed tables. A deny-list blocks file access and data mutation.
- **Read-only execution:** DuckDB is opened read-only with external access disabled.
- **Bounded agent loop:** invalid SQL is fed back to the model for up to four steps, then the agent refuses.
- **Deterministic CI:** a fake LLM provider makes the whole test suite run offline. Groq is used for the live demo.

## Results and limitations

The evaluation harness (`make eval`) measures execution accuracy, refusal precision/recall and latency. Numbers are published here after the run. The bundled data is synthetic, and prompt-injection detection is deliberately conservative pattern matching.
