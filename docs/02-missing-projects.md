# 02 — Missing Projects (specs + architectures)

The goal is to fill the gaps from [01-github-audit.md](01-github-audit.md) with **as few projects as possible**. The projects chain together, so one dataset and one warehouse feed the AI projects. That chaining is what makes it read as "AI **and** data engineer" rather than two unrelated piles.

```mermaid
flowchart LR
  P1[P1 Lakehouse ELT<br/>batch DE] --> P4[P4 Text-to-SQL Agent<br/>bridge flagship]
  P2[P2 Streaming pipeline] --> P1
  P3[P3 LoRA fine-tune<br/>text-to-SQL model] --> P4
  P5[P5 LLM eval + observability<br/>upgrade Patient RAG] -.eval harness reused.-> P4
  P6[P6 MLOps<br/>upgrade fraud-detector]
```

## By track

| Data Engineering | AI Engineering | Bridge (both) |
|---|---|---|
| **P1** Lakehouse ELT: Dagster, dbt, DuckDB/Parquet, data quality, Terraform (+ Spark stretch) | **P5** LLM eval & observability (upgrade Patient RAG) | **P4** Text-to-SQL agent over the P1 warehouse |
| **P2** Real-time streaming: Redpanda/Kafka, windowed aggregations, Grafana | **P3** QLoRA fine-tune (text-to-SQL) | |
| | **P6** MLOps fraud service: MLflow, FastAPI, drift monitoring | |

## By priority

| Priority | Project | Proves | New or upgrade | Effort |
|---|---|---|---|---|
| **P1** | Lakehouse ELT pipeline | orchestration, dbt, data modelling, DQ, cloud storage, IaC | New (reuses Online-Safety DSA domain) | 2 wks |
| **P4** | Text-to-SQL analytics agent | agents + SQL + guardrails + evals, on *your own* warehouse | New | 1.5 wks |
| **P5** | LLM eval & observability | eval sets, LLM-as-judge, tracing, CI regression gates | Upgrade PATIENT_ASSISTANT_RAG | 1 wk |
| **P6** | MLOps fraud service | MLflow, registry, FastAPI serving, drift monitoring | Upgrade fraud-detector | 1 wk |
| **P3** | LoRA fine-tune | PEFT, dataset curation, eval vs base, HF Hub | New | 1 wk |
| **P2** | Streaming pipeline | Kafka/Redpanda, stream processing, real-time OLAP | New | 1.5 wks |

If time is short, do **P1 → P4 → P5**. That alone fixes the DE gap and gives you a flagship.

**Free-tier note:** limits below were correct as far as I know at time of writing, but free tiers change often. Check each provider's pricing page before you rely on one.

---

## P1 — EU DSA Transparency Lakehouse (batch data engineering)

**Story:** "I built a daily pipeline over the EU Digital Services Act transparency database (millions of content-moderation decisions per day). It goes raw → bronze/silver/gold with dbt, has data-quality gates, and publishes a public dashboard." This reuses the domain knowledge from your Online-Safety project.

```mermaid
flowchart LR
  subgraph Source
    DSA[EU DSA daily dumps<br/>CSV/zip]
  end
  subgraph Orchestration["Dagster (local) / GitHub Actions cron (prod)"]
    ING[Python ingest<br/>incremental by date]
    DBT[dbt-duckdb<br/>bronze → silver → gold]
    DQ[dbt tests + Soda/GX<br/>data contracts]
  end
  subgraph Storage
    R2[(Cloudflare R2<br/>Parquet, partitioned by date)]
    MD[(DuckDB / MotherDuck)]
  end
  subgraph Serve
    EV[Evidence.dev static dashboard<br/>GitHub Pages]
  end
  DSA --> ING --> R2 --> DBT --> MD
  DBT --> DQ
  MD --> EV
  TF[Terraform] -.provisions.-> R2
```

- **Stack:** Python, Dagster, dbt-core + dbt-duckdb, DuckDB/MotherDuck, Parquet, Cloudflare R2 (S3 API), Soda Core or Great Expectations, Terraform, GitHub Actions, Evidence.dev.
- **Must-haves:**
  - Incremental, idempotent loads. A re-run for the same date must not duplicate rows.
  - Star schema in gold (`fct_moderation_decisions`, `dim_platform`, `dim_category`, `dim_date`).
  - dbt docs + lineage graph published to GitHub Pages.
  - A DQ failure stops the run and opens a GitHub issue.
  - `make up` runs everything locally in Docker.
  - A README section with row counts, run time and cost (€0).
- **Free deploy:** GitHub Actions cron (free for public repos), R2 free tier (around 10 GB), MotherDuck free tier *or* just commit gold Parquet ≤ 100 MB, and the Evidence static site on GitHub Pages.
- **Stretch:** a PySpark version of the silver layer on a month of data (run on Databricks Free Edition or locally) with a DuckDB-vs-Spark benchmark table. This covers the "Spark" gap.

## P2 — Real-time Wikipedia Edits Stream

**Story:** "I process live Wikimedia edit events: per-minute edit rates, bot-vs-human ratios, and anomaly alerts."

```mermaid
flowchart LR
  WM[Wikimedia EventStreams<br/>SSE, public] --> PR[Python producer]
  PR --> RP[(Redpanda / Kafka<br/>topic: wiki.edits)]
  RP --> SP[Stream processor<br/>Bytewax or Spark Structured Streaming<br/>windowed aggregations]
  SP --> CH[(ClickHouse or Postgres)]
  SP --> DLQ[(Dead-letter topic)]
  CH --> GF[Grafana dashboard]
  RP --> SR[Schema Registry<br/>Avro/JSON schema]
```

- **Must-haves:** schema registry and schema evolution, dead-letter queue, tumbling and sliding windows, exactly-once *or* documented at-least-once and idempotent sinks, consumer-lag metric, `docker compose up` in one command.
- **Free deploy:** this is honestly a local-first project. Record a 60-second GIF/video for the README and portfolio. Optionally run the producer and a lightweight consumer on a GitHub Actions schedule that writes hourly snapshots to the P1 dashboard.

## P3 — LoRA Fine-tuned Text-to-SQL Model

**Story:** "I fine-tuned a 1–3B open model with QLoRA for text-to-SQL on my own warehouse schema and beat the base model by X points of execution accuracy."

```mermaid
flowchart LR
  SP[Public text-to-SQL data<br/>e.g. Spider/BIRD subset] --> DS[Dataset builder]
  GS[Synthetic Q/SQL pairs<br/>on P1 gold schema<br/>validated by executing] --> DS
  DS --> TR[QLoRA training<br/>PEFT + TRL<br/>Kaggle/Colab free GPU]
  TR --> HF[(HF Hub: adapter + model card)]
  HF --> EV[Eval: execution accuracy<br/>base vs tuned vs API model]
```

- **Must-haves:** held-out test split, *execution* accuracy (run the SQL, compare result sets) rather than string match, a model card, training curves (W&B free or TensorBoard), and a cost/time table.
- **Free deploy:** Kaggle notebooks (free weekly GPU quota), Google Colab free tier, Hugging Face Hub for weights.

## P4 — "Ask the Data" Text-to-SQL Agent (bridge flagship)

**Story:** "Ask a question in English about EU content moderation, and an agent writes safe SQL against my warehouse, runs it, charts the result, and cites the query."

```mermaid
flowchart TB
  U[User] --> UI[Gradio / Streamlit UI]
  UI --> AG[Agent loop]
  AG --> SC[Schema retriever<br/>dbt docs → embeddings]
  AG --> LLM[LLM: P3 model or free API]
  AG --> GR[SQL guardrails<br/>read-only, sqlglot parse,<br/>LIMIT, allow-listed tables]
  GR --> DB[(DuckDB gold layer from P1)]
  DB --> VZ[Auto chart]
  AG --> TR[Tracing: Langfuse / Phoenix]
  EVS[Eval set: 100 Q→expected result] -.CI.-> AG
```

- **Must-haves:** read-only connection, SQL AST validation (`sqlglot`), query timeout, an answer that always shows the SQL, an eval suite run in CI (execution accuracy, refusal rate on unsafe prompts), and traces with latency and cost.
- **Free deploy:** Hugging Face Spaces (free CPU) with the DuckDB file bundled. LLM via a free-tier API (e.g. Groq or Gemini free tier) *or* your P3 model through the HF Inference API. Put the key in Space secrets.

## P5 — LLM Eval & Observability (upgrade PATIENT_ASSISTANT_RAG)

**Story:** "I turned my RAG prototype into a measured system. Retrieval recall went from X to Y after adding hybrid search + reranking, and every PR is gated on an eval suite."

```mermaid
flowchart LR
  Q[Golden set<br/>~100 Q/A + source pages] --> RUN[Eval runner]
  RUN --> RAG[RAG pipeline<br/>BM25 + vector hybrid → reranker → LLM]
  RAG --> M1[Retrieval: recall@k, MRR]
  RAG --> M2[Generation: faithfulness,<br/>answer relevance — LLM-as-judge]
  RAG --> M3[Safety: emergency-detection<br/>precision/recall, refusal tests]
  M1 & M2 & M3 --> RPT[Report + CI gate]
  RAG --> OBS[Langfuse / Arize Phoenix traces]
```

- **Must-haves:** a versioned golden dataset, before/after ablation table (vector only vs hybrid vs +reranker), judge-agreement check against ~30 hand labels, a GitHub Action that fails if faithfulness drops more than N points, and screenshots of the trace dashboard.
- **Free deploy:** HF Spaces for the demo, Phoenix runs locally, Langfuse has a free cloud tier.

## P6 — Production Fraud Detection Service (upgrade fraud-detector)

```mermaid
flowchart LR
  D[Data] --> TP[Training pipeline] --> ML[(MLflow tracking + registry)]
  ML -->|"@champion"| API[FastAPI /predict<br/>Pydantic schema]
  API --> LOG[(Prediction log)]
  LOG --> EVI[Evidently drift report<br/>scheduled]
  EVI -->|drift| RT[Retrain trigger]
  API --> DOCK[Docker] --> HFS[HF Spaces / Render]
  CI[GitHub Actions: tests, build, deploy] --> DOCK
```

- **Must-haves:** model registry with champion/challenger aliases, a reproducible training run (pinned data version + seed), API contract tests, a load-test number (p95 latency with Locust), a drift report published as HTML, and a model card covering threshold choice and cost of false positives.
- **Free deploy:** HF Spaces Docker SDK (free CPU) or Render free web service (sleeps when idle, so say so in the README). MLflow runs locally, or use DagsHub's free hosted MLflow.

---

## Definition of done (every project)

- [ ] README follows [06-project-readme-template.md](06-project-readme-template.md): architecture diagram, results table, how to run, trade-offs.
- [ ] **Live demo link** or a ≤ 90-second video/GIF.
- [ ] CI green badge, tests, lint (ruff) and type-check (mypy/pyright) where it makes sense.
- [ ] No secrets, no raw data > 50 MB, no `__pycache__` committed.
- [ ] A `docs/DECISIONS.md` with 3–5 "I chose X over Y because…" entries (you already do this in autodev, so keep it up).
- [ ] A matching case-study page on the portfolio site.
