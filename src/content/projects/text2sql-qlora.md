---
title: "Text-to-SQL QLoRA Fine-tune"
summary: "Fine-tuning a small open model to write DuckDB SQL for a star schema, judged by execution accuracy rather than string matching."
track: ["ai", "ml", "data"]
stack: ["Python", "Qwen2.5-Coder-1.5B", "QLoRA (PEFT/TRL)", "SQLGlot", "DuckDB", "Kaggle GPU"]
repo: "https://github.com/lakkireddymahakanth-eng/text2sql-qlora"
cover: "/images/projects/text2sql-qlora.svg"
metrics:
  - { label: "Executable synthetic examples", value: "197 / 197" }
  - { label: "Held-out test questions", value: "133" }
  - { label: "Invalid pairs dropped", value: "0" }
  - { label: "Base vs tuned accuracy", value: "TODO: report after the GPU run" }
role: "Solo project: dataset generation, validation, splits, training notebook and evaluation harness."
featured: false
order: 6
date: 2026-12-13
status: "evaluation"
---

## Problem

Can a 1.5B-parameter open model, fine-tuned for free, write correct SQL for one specific warehouse? And how do you measure "correct"?

## What I built

- **Dataset:** template-generated question/SQL pairs over a synthetic DuckDB copy of my [lakehouse](/projects/dsa-lakehouse-pipeline/) gold schema. Every pair is parsed by SQLGlot and executed. 197 of 197 pairs ran.
- **Leakage control:** the split is by template family, not by row, so the 133 held-out questions test generalisation rather than memorisation.
- **Evaluation:** execution accuracy (compare result sets, order-insensitive unless `ORDER BY`) on a read-only connection with timeouts.
- **Training:** 4-bit QLoRA on Qwen2.5-Coder-1.5B-Instruct in a self-contained Kaggle/Colab notebook.

## Results and limitations

Base-model and tuned-model execution accuracy are published after the free-GPU training run. No numbers are claimed before that.
