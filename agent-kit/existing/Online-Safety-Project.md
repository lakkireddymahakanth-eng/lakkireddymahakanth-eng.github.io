# AGENT_TASKS — Online Safety (EU DSA + Jigsaw)

Rules: `c:\Lakki_projects_VSCODE\portfolio-website\agent-kit\COMMON_RULES.md`. This file is git-excluded (local only).

## Context
Cleanup commit untracked the raw CSVs and added `data/README.md`. The industrial version of this analysis is the new project `c:\Lakki_projects_VSCODE\dsa-lakehouse-pipeline`.

## Tasks
- [ ] `scripts/download_data.py` for the DSA dump (exact URL format from transparency.dsa.ec.europa.eu); Jigsaw stays a manual Kaggle download with clear instructions
- [ ] Make `main.py` fail with a helpful message when data is missing
- [ ] Embed `outputs/*.png` in the README with a 3–5 bullet "key findings" section from real outputs
- [ ] Pin `requirements.txt`; add a smoke test on a tiny fixture CSV + CI
- [ ] README "Next step" link to `dsa-lakehouse-pipeline` once it exists
