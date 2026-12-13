# AGENT_TASKS — Railwise (Siemens supplier-risk, Nebius hackathon)

Rules: `c:\Lakki_projects_VSCODE\portfolio-website\agent-kit\COMMON_RULES.md`. This file is git-excluded (local only).
Read the repo's own `AGENTS.md` / `CLAUDE.md` first; they take precedence for code style.

## Context (verified 2026-12-13)
- Team project (2 contributors). README links to `Ganeshlakshmana/Nebius-hack`. The only branch was `docs/comprehensive-readme`; `github_settings.ps1` creates `main`.
- Has `.github/workflows/trust-evals.yml`, per-agent GUARDRAILS/EVALS docs, and a backend `tests/` folder.

## Tasks
- [ ] README top section: one-line pitch, **"My role"** (ask the user what they built vs the teammate), and team credit
- [ ] Results table from real runs of the existing evals (`trust-evals.yml` / backend tests): pass rates, guardrail block rate, latency
- [ ] Screenshots / 60 s demo GIF of the dashboard in `docs/` (ask the user to record if needed)
- [ ] Make it runnable for a stranger: `.env.example` complete, a `make dev` or compose file, seed data instructions
- [ ] Free demo: static frontend on Vercel Hobby / Cloudflare Pages + FastAPI on HF Spaces or Render free, **or** a recorded demo if the LLM costs make a public demo unsafe. Ask the user.
- [ ] Check that no API keys or internal data from the hackathon are committed (search history for `sk-`, `key`, `token`)
