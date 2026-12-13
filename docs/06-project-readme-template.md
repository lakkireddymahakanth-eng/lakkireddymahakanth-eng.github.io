# 06 — Project README Template

Copy this into every portfolio repo. Recruiters spend about 30 seconds per README, so the top 20 lines must carry it. Save the file as **UTF-8** (not PowerShell's default UTF-16 from `echo >>`, which is what garbled two of your current READMEs).

````markdown
# <Project Name> — <one-line what it does>

[![CI](https://github.com/<user>/<repo>/actions/workflows/ci.yml/badge.svg)](…) [![Live demo](https://img.shields.io/badge/demo-live-brightgreen)](<url>) ![Python](https://img.shields.io/badge/python-3.11-blue)

<One paragraph: the problem, who has it, what this does about it.>

![demo](docs/demo.gif)

## Results
| Metric | Value |
|---|---|
| e.g. Execution accuracy (100-question eval) | 82% (base model: 61%) |
| e.g. Pipeline runtime / rows per day | 4 min / 1.2 M |
| e.g. p95 API latency | 120 ms |
| Monthly cost | €0 |

## Architecture
```mermaid
flowchart LR
  A[Source] --> B[Process] --> C[(Store)] --> D[Serve]
```

## Quick start
```bash
git clone …
make up        # or: docker compose up
make test
```

## Key design decisions
- **X over Y** because … (trade-off accepted: …)
- …

## My role
Solo project / Team of N. I built …

## Limitations & next steps
- …

## Data & licence
Sources with licences. Code under MIT.
````

## Repo hygiene checklist

- [ ] Description + topics set on GitHub
- [ ] `.gitignore` includes `__pycache__/`, `.env`, data dumps, model weights, vector-store files
- [ ] Raw data > 50 MB is downloaded by a script, not committed
- [ ] `requirements.txt` or `pyproject.toml` with pinned versions
- [ ] CI workflow lives in `.github/workflows/`
- [ ] `LICENSE` file
- [ ] No notebooks with huge outputs (`nbstripout`)
