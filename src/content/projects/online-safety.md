---
title: "Online Safety — EU DSA Analysis"
summary: "Analyzed EU Digital Services Act transparency data alongside toxicity data to explore online safety patterns."
track: ["data", "responsible-ai"]
stack: ["Python", "Pandas", "Data analysis", "EU DSA"]
repo: "https://github.com/lakkireddymahakanth-eng/Online-Safety-Project"
cover: "/images/projects/online-safety.svg"
metrics:
  - { label: "Verified result", value: "TODO: measure and verify" }
role: "Solo project."
featured: false
order: 10
date: 2026-12-13
status: "active"
---

## The problem

Online platforms publish transparency information about content moderation, while toxic-language datasets provide another lens on online harm. This project brings EU Digital Services Act transparency data and Jigsaw toxicity analysis into one analytical project.

## Data workflow

```mermaid
flowchart LR
  DSA[EU DSA transparency data] --> Clean[Prepare and analyze]
  Jigsaw[Jigsaw toxicity data] --> Clean
  Clean --> Analysis[Online safety analysis]
  Analysis --> Findings[Charts and findings]
```

## Data and limitations

The DSA data is downloadable directly; the Jigsaw data is a manual Kaggle download. Correlations in these sources should not be read as causal evidence about platform behaviour. This analysis grew into my production-style [DSA lakehouse pipeline](/projects/dsa-lakehouse-pipeline/).

## Next steps

Add reproducible data-download instructions, a small synthetic smoke-test fixture, and charts tied to findings that can be verified from an actual run.
