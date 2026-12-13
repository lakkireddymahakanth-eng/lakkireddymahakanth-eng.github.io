# AGENT_TASKS — fraud-detector → production ML service (P6)

Rules: `c:\Lakki_projects_VSCODE\portfolio-website\agent-kit\COMMON_RULES.md`. This file is git-excluded (local only).

## Context (verified 2026-12-13)
- Cleanup commit fixed files pasted twice, seeded models, added PR-AUC to `src/evaluate.py`, and wrote the README.
- Dataset `data/creditcard.csv` (Kaggle mlg-ulb/creditcardfraud) is git-ignored. A copy plus 5 figures (PR curves, ROC, confusion matrices, feature importances) and notebooks exist in `c:\Lakki_projects_VSCODE\fraud_detecter project\`.

## M1 Re-baseline
- [ ] Copy `creditcard.csv` into `data/`, run `python main.py`, and update the README results table with the new numbers (including PR-AUC)
- [ ] Regenerate figures into `docs/figures/` from code (not by copying old PNGs) and embed them in the README
- [ ] Add tests (pytest) with a tiny synthetic dataset; add CI
- [ ] Pin requirements; convert `reports/case_study.docx` to `docs/case_study.md`

## M2 Better modelling
- [ ] Add LightGBM/XGBoost + `class_weight` / SMOTE variants; select by PR-AUC with CV
- [ ] Choose the threshold from a cost function (cost of a false positive vs a missed fraud) and document it
- **Accept:** comparison table from real runs.

## M3 MLflow
- [ ] Track params/metrics/artifacts in MLflow (local `mlruns/`, git-ignored); register the best model; alias `champion`
- **Accept:** `mlflow ui` screenshot in `docs/`.

## M4 Serving
- [ ] FastAPI `POST /predict` (pydantic schema for the 30 features; returns probability + decision + model version), `GET /health`
- [ ] Load the model from the registry alias or an exported artifact; Dockerfile
- [ ] Contract tests + Locust load test → p50/p95 latency in README

## M5 Monitoring
- [ ] Log predictions; Evidently data-drift report comparing recent traffic vs training (simulate drift with a script)
- [ ] Scheduled GitHub Action produces the HTML report as an artifact

## M6 Deploy
- [ ] HF Spaces (Docker SDK) deploy config + README live link (user deploys)
- [ ] Model card: data, metrics, threshold choice, limitations
