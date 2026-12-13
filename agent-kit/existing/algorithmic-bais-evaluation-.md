# AGENT_TASKS — Algorithmic Bias Evaluation

Rules: `c:\Lakki_projects_VSCODE\portfolio-website\agent-kit\COMMON_RULES.md`. This file is git-excluded (local only).

## Context (verified 2026-12-13)
- Your local `src/config.py` has uncommitted content: `COMPAS_PATH = "data/compas_two_years.csv"`. But the committed file is **`data/compas-scores-two-years.csv`**, so that path is wrong. Fix the path, then commit `config.py` and use it in `data_loader.py` instead of hard-coded paths.
- `src/utils.py` was empty and has been removed.

## Tasks
- [ ] Fix and commit `src/config.py` (above); `python main.py` runs end to end from a fresh clone
- [ ] README: embed `outputs/*.png`; add a results table *before vs after mitigation* (TPR/FPR gap, demographic-parity difference, accuracy) from real runs
- [ ] Compare against a library baseline (Fairlearn `MetricFrame` / `ExponentiatedGradient`) to validate your metric code
- [ ] Short model card + ethics note (limitations of COMPAS labels)
- [ ] Pin requirements; tests for the fairness metric functions on a hand-computed toy example; CI
