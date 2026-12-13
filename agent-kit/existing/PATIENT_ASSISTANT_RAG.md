# AGENT_TASKS — Patient Assistant RAG → measured, evaluated system (P5)

Rules: `c:\Lakki_projects_VSCODE\portfolio-website\agent-kit\COMMON_RULES.md`. This file is git-excluded (local only).

## Context (verified 2026-12-13)
- These files are **empty** although the README advertises the features: `SRC/interfaces/cli.py`, `SRC/config/settings.py`, `SRC/core/utils.py`, `SRC/database/models.py`, `SRC/database/repository.py`, and **all three** `tests/test_*.py`.
- `data/conversations.json` and `data/appointments.json` are runtime state that is committed and changes every run. They may contain user-entered health text.
- `uploads/`, `storage/` (Chroma) and audio files are now untracked by the cleanup commit.
- LLM backend is Ollama (`requirements.txt`).

## M1 Honesty + hygiene
- [ ] Either implement `cli.py` (basic REPL over the same services as the web UI) or remove the CLI claim from the README. **Ask the user which.**
- [ ] Implement `config/settings.py` (pydantic-settings: model name, Chroma path, data dir) and use it instead of scattered constants
- [ ] Move runtime JSON state out of git: ship `data/*.example.json` with synthetic records, git-ignore the real files, and create them on first run
- [ ] Write real tests for `rag_engine`, `patient_service`, and `safety` (emergency detection) with a fake LLM + temp Chroma dir
- **Accept:** `pytest` passes with ≥ 15 meaningful tests; CI green.

## M2 Golden evaluation set
- [ ] `evals/golden.jsonl`: ~100 questions over the 5 guideline PDFs with the expected source doc + page and a reference answer (draft with an LLM, then **flag for user review**)
- [ ] `evals/safety.jsonl`: emergency vs non-emergency messages for detector precision/recall
- **Accept:** dataset versioned, with a README describing how it was built.

## M3 Eval harness + baseline
- [ ] `python -m evals.run` reports retrieval recall@k and MRR, LLM-as-judge faithfulness and answer relevance, emergency-detection P/R, latency p50/p95
- [ ] Judge sanity check: agreement with 30 hand-labelled items (**user labels them**)
- **Accept:** `results/baseline.md` with real numbers.

## M4 Improve retrieval (ablation)
- [ ] Hybrid BM25 + vector, then add a cross-encoder reranker; better chunking (by section headings)
- **Accept:** ablation table (vector / hybrid / hybrid+rerank) in README from real runs.

## M5 Observability + CI gate
- [ ] Arize Phoenix tracing (OpenTelemetry) for retrieval + generation spans; screenshot in `docs/`
- [ ] GitHub Action runs retrieval evals (no LLM needed) on PRs and fails if recall@5 drops more than 3 points
- [ ] Enable the commented `test` job in `.github/workflows/ci.yml`

## M6 Demo
- [ ] HF Spaces demo with **synthetic patients only**, text chat (voice optional), and an LLM via a free API instead of local Ollama (ask the user which)
- [ ] README: results tables, architecture diagram, disclaimer, live link
