# Common rules for coding agents (all portfolio projects)

These rules apply to every project. Each project's `AGENTS.md` adds project-specific details.

## Workflow
- Work through `TASKS.md` **in order**, one milestone at a time. Tick a checkbox only when its acceptance check actually passes.
- Make small, focused commits with conventional messages (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- **Never push, create GitHub repos, or change repo settings unless the user asks.**
- If a task is ambiguous or blocked (missing credentials, paid service needed), stop and ask. Don't invent a workaround that changes the scope.

## Honesty
- **Never fabricate metrics, results, screenshots or features.** Every number in a README must come from a run whose command is documented. If something isn't done, the README says so.
- Don't claim a feature in the README until it is implemented and tested.

## Python standards
- Python 3.11, `pyproject.toml` (deps pinned with `>=x.y,<x+1`), a `src/` layout.
- `ruff` (lint + format), type hints on public functions, `pytest` tests next to every module that has logic.
- A `Makefile` (or `justfile`) with at least: `install`, `lint`, `test`, `run`, and `up`/`down` if Docker is used.
- Config via environment variables loaded from `.env`. Commit `.env.example`, **never** `.env` or keys.
- Use logging, not print, in library code.

## Repo hygiene
- `.gitignore` covers `__pycache__/`, `.venv/`, `.env`, data dumps, model weights, vector stores and generated outputs.
- No file > 50 MB, and no raw datasets committed. Add a download script instead.
- No personal or real medical data anywhere, including tests and fixtures. Use synthetic data.
- CI in `.github/workflows/ci.yml`: lint + tests on every push/PR. It must pass before a milestone is done.

## Documentation (part of Definition of Done)
- `README.md` follows the template in `c:\Lakki_projects_VSCODE\portfolio-website\docs\06-project-readme-template.md`: one-line pitch, results table, Mermaid architecture, quick start, design decisions, limitations.
- `docs/DECISIONS.md`: one entry per significant choice ("Chose X over Y because…; trade-off: …").
- Add a demo GIF or screenshots under `docs/` once something is visible.

## Free-tier only
Every service must have a free tier that needs no paid plan. If a step would need a paid plan, stop and ask.
