# AGENT_TASKS — SunPath AI (repo `rienco`)

Rules: `c:\Lakki_projects_VSCODE\portfolio-website\agent-kit\COMMON_RULES.md`. This file is git-excluded (local only).
Read the repo's `AGENTS.md` and `.github/copilot-instructions.md` first.

## Context (verified 2026-12-13)
- Local clone at `c:\Lakki_projects_VSCODE\Hackathon\New folder` has uncommitted edits in `apps/web/app/...` and an untracked `apps/web/lib/mockData.ts`. Don't touch those without asking.
- Backend has tests (`apps/api/tests/test_gdpr.py`, `test_sequence_engine.py`, …) but there's no CI workflow.
- README is 10 lines.

## Tasks
- [ ] Full README: problem (solar sales follow-up), features (GDPR consent, sequence engine, ghost-risk scoring, discount engine), architecture Mermaid (Next.js ↔ FastAPI ↔ Postgres), screenshots, quick start
- [ ] CI: backend pytest + frontend `npm run build` / lint
- [ ] Where is the AI? Document which parts use an LLM. If none yet, add one well-scoped LLM feature (e.g. drafting a follow-up message with guardrails) **after asking the user**
- [ ] Seed script + demo data so a stranger can run it in 5 minutes
- [ ] Free demo: frontend on Vercel/Cloudflare Pages + API on Render/HF Spaces + Neon/Supabase free Postgres (user deploys)
