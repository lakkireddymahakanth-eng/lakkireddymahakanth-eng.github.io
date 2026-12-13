---
title: "Online Safety — EU DSA Analysis"
summary: "Analyzed EU Digital Services Act transparency data alongside toxicity data to explore online safety patterns."
track: ["data", "responsible-ai"]
stack: ["Python", "Pandas", "Data analysis", "EU DSA"]
repo: "https://github.com/lakkireddymahakanth-eng/Online-Safety-Project"
cover: "/images/projects/online-safety.svg"
metrics:
  - { label: "Verified result", value: "TODO: measure and verify" }
role: "Analysis project; detailed contribution notes are not available in this workspace."
featured: false
order: 5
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

The project notes identify the DSA source as downloadable and the Jigsaw data as a manually obtained Kaggle dataset. Dataset sizes and analytical findings are not present in the supplied materials, so they are not reproduced here. Correlations in these sources should not be read as causal evidence about platform behavior.

## Next steps

Add reproducible data-download instructions, a small synthetic smoke-test fixture, and charts tied to findings that can be verified from an actual run.
