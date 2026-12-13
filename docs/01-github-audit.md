# 01 — GitHub Audit (lakkireddymahakanth-eng)

Snapshot taken 2026-12-13 from the public GitHub API: 13 public repos, 0 forks, 0 stars, no bio, no website link.

## 1. Repo-by-repo review

| # | Repo | What it is | Portfolio value | Problems found |
|---|------|-----------|-----------------|----------------|
| 1 | **Reinforcement-Learning-Coding-Agent** | `autodev`: local LLM coding agent, Docker sandbox, pytest gate, RL env/reward, hidden tests against reward hacking | ★★★★★ AI eng flagship | README says *no measured results yet*, so add an eval table. Repo name ≠ package name (`autodev`). |
| 2 | **nebius_hackathon_Siemens_energy** | "Railwise": Next.js + FastAPI multi-agent supplier-risk app, guardrails, evals CI workflow | ★★★★★ AI eng + full-stack | Default branch is `docs/comprehensive-readme`, not `main`. README points to another person's repo, so say what *you* built. Rename it (e.g. `railwise-supplier-risk`). |
| 3 | **PATIENT_ASSISTANT_RAG** | Voice/multimodal RAG health assistant, ChromaDB, Streamlit, Docker | ★★★★ AI eng | ⚠️ `uploads/P001…P012/WhatsApp Image…jpeg` are committed. **If they show real people or real medical data, remove them and purge history now.** `.github/ci.yml` is not inside `.github/workflows/`, so CI never runs. Committed `storage/chroma.sqlite3`, `response.mp3`, `temp_audio.wav`, `__pycache__`. |
| 4 | **rienco** (SunPath AI) | Solar sales co-pilot: Next.js + FastAPI + SQL migrations | ★★★ | Repo name doesn't match the product. README is 10 lines and ends with a garbled `# r i e n c o` (UTF-16 from PowerShell `echo >>`). `__pycache__` committed. |
| 5 | **Online-Safety-Project** | EU DSA transparency + Jigsaw toxicity analysis | ★★★ (best DE seed) | 53 MB of raw CSVs committed, so replace them with a download script. `__pycache__`. |
| 6 | **algorithmic-bais-evaluation-** | Fairness metrics on COMPAS / Adult | ★★★ Responsible AI | Typo in name ("bais") and trailing `-`. `__pycache__`. |
| 7 | **Geospatial-urban-analysis** | Nairobi WorldPop raster + OSM + Open-Meteo | ★★★ | Good README. Add output images to the README. |
| 8 | **fraud-detector** | Tabular fraud classification | ★★ | **README is empty.** `case_study.docx` should be Markdown. `__pycache__`. |
| 9 | **End-to-End_ML_Project** | Student-performance pipeline | ★ | Empty README. Follows a widely used tutorial layout that recruiters see often. |
| 10 | **python-ideal-function-mapping** | University assignment (IU DLMDSPWP01) | ★ | Duplicate of #11. |
| 11 | **python-function-mapping** | Same assignment, earlier version | ★ | Duplicate, so archive it. |
| 12 | **Advanced-Stastitics-Assignment** | Statistics coursework | ★ | Typo in name. README is UTF-16 garbled. |
| 13 | **Machine_learning** | Empty (1 README) | — | Delete it. |

## 2. Skill coverage: what your GitHub proves today

| Skill area | Evidence today | Gap |
|------------|---------------|-----|
| LLM apps / RAG | PATIENT_ASSISTANT_RAG | No retrieval-quality numbers, no hybrid search or reranking |
| Agents / tool use | Railwise, autodev | ✅ Strong |
| RL / post-training | autodev (RL env + reward) | No trained-model results yet |
| **Fine-tuning (LoRA/QLoRA)** | — | ❌ Missing |
| **LLM evaluation & observability** | Railwise evals workflow (partial) | ❌ No standalone eval harness, tracing or cost/latency dashboards |
| **MLOps** (tracking, registry, serving, drift) | — | ❌ Missing |
| Classic ML / stats | fraud, fairness, E2E, stats | ✅ Enough, so stop adding more |
| Responsible AI | fairness, online safety | ✅ A real differentiator, so keep it |
| **Batch pipelines + orchestration** (Airflow/Dagster/Prefect) | — | ❌ Missing |
| **Data modelling / dbt / warehouse** | — | ❌ Missing |
| **Spark / distributed processing** | — | ❌ Missing |
| **Streaming** (Kafka/Redpanda) | — | ❌ Missing |
| **Data quality / contracts** | — | ❌ Missing |
| **Cloud + IaC** (Terraform, any cloud) | — | ❌ Missing |
| Full-stack / APIs | Railwise, SunPath (Next.js + FastAPI) | ✅ |
| Docker / CI | autodev, Railwise | ✅ (but broken in the RAG repo) |
| **Live deployed demos** | — | ❌ None. This is the biggest single gap. |

**Bottom line:** your GitHub reads as *AI engineer / data scientist*. Nothing on it proves **data engineering** yet. Every DE skill row is empty, and there are no live demo links anywhere.

## 3. Cleanup checklist (do this first, about 1 day)

1. **PATIENT_ASSISTANT_RAG privacy:** check `uploads/`. If it holds any real images, remove them, rewrite history (`git filter-repo --path uploads --invert-paths`), and force-push.
2. Add a Python `.gitignore` everywhere (`__pycache__/`, `*.pyc`, `.env`, `storage/`, `*.wav`, `*.mp3`) and `git rm -r --cached` the junk.
3. Move `PATIENT_ASSISTANT_RAG/.github/ci.yml` → `.github/workflows/ci.yml`.
4. Set Railwise default branch to `main`.
5. Rename repos (GitHub redirects old URLs):
   - `nebius_hackathon_Siemens_energy` → `railwise-supplier-risk-agents`
   - `rienco` → `sunpath-ai-solar-copilot`
   - `algorithmic-bais-evaluation-` → `algorithmic-bias-evaluation`
   - `Advanced-Stastitics-Assignment` → `advanced-statistics-coursework`
   - `PATIENT_ASSISTANT_RAG` → `patient-assistant-rag`
6. Fix the UTF-16 READMEs (rienco, statistics). Save them as UTF-8.
7. Write READMEs for `fraud-detector` and `End-to-End_ML_Project` using [06-project-readme-template.md](06-project-readme-template.md).
8. Archive `python-function-mapping`, `End-to-End_ML_Project` and the statistics repo (Settings → Archive). Delete `Machine_learning`.
9. Add a description and topics to every repo (`llm`, `rag`, `data-engineering`, `dbt`, …).
10. Create a **profile README** (a repo named `lakkireddymahakanth-eng`) and set bio + website link.

## 4. Pin these six (after the new projects exist)

1. Railwise multi-agent (AI eng, full-stack)
2. autodev RL coding agent (AI eng, research depth)
3. Lakehouse ELT pipeline *(new, P1 in 02)*
4. Text-to-SQL agent over the warehouse *(new, bridge project)*
5. Patient RAG + eval harness *(upgraded)*
6. Streaming pipeline *or* MLOps fraud service *(new)*

Until the new projects exist, pin: Railwise, autodev, patient-assistant-rag, sunpath-ai, online-safety, algorithmic-bias-evaluation.
