---
title: "Algorithmic Bias Evaluation"
summary: "Explored fairness metrics for COMPAS and Adult datasets, with a focus on group-level model behavior."
track: ["ml", "responsible-ai"]
stack: ["Python", "Fairness metrics", "COMPAS", "Adult dataset"]
repo: "https://github.com/lakkireddymahakanth-eng/algorithmic-bais-evaluation-"
cover: "/images/projects/fairness.svg"
metrics:
  - { label: "Verified result", value: "TODO: measure and verify" }
role: "Coursework/project implementation; run results were not included in the supplied notes."
featured: false
order: 6
date: 2026-12-13
status: "evaluation"
---

## The problem

Aggregate model accuracy can hide different error rates across groups. This project studies fairness metrics using COMPAS and Adult datasets and examines how mitigation affects measured outcomes.

## Evaluation approach

```mermaid
flowchart LR
  Data[COMPAS / Adult data] --> Model[Baseline model]
  Model --> Metrics[Group fairness metrics]
  Model --> Mitigation[Mitigation method]
  Mitigation --> Metrics
  Metrics --> Compare[Compare utility and group outcomes]
```

## Evaluation status and limitations

The available notes identify a pending dataset-path correction and ask for validation against Fairlearn. No before/after metrics are available here. COMPAS labels and risk scores are contested proxies; fairness metrics can reveal disparities but cannot resolve the underlying policy or measurement questions.

## Next steps

Run the analysis from a clean checkout, compare the custom metrics against a library baseline, and report accuracy alongside group metrics with clear dataset and label limitations.
