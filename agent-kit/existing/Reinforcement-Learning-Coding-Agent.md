# AGENT_TASKS — autodev RL coding agent

Rules: `c:\Lakki_projects_VSCODE\portfolio-website\agent-kit\COMMON_RULES.md`. This file is git-excluded (local only).
Read `README.md`, `AUTODEV_SPEC.md`, `docs/DECISIONS.md`, `docs/REPORT.md` first.

## Context (verified 2026-12-13)
- README states "no GRPO-trained model or measured model results are claimed yet". `results/` has results.csv/md/summary.json.
- Uncommitted local changes exist in `.gitignore`, `src/autodev/sandbox.py`, `tests/test_tools_sandbox.py`, plus an untracked `renovate/` dir. Don't overwrite them; ask the user about their status first.

## Tasks
- [ ] Baseline eval table: base model pass@1 on the eval split (visible vs hidden tests), with exact commands, in README
- [ ] Reward-hacking section: examples the hidden tests caught (from `docs/REPORT.md`/results), since this is the most interesting story
- [ ] If compute allows (Kaggle/Colab free GPU): a short GRPO run on the train split → before/after table. Otherwise keep "in progress" wording
- [ ] Demo GIF of one `autodev` run (goal → patch → tests green) in `docs/`
- [ ] README: architecture Mermaid (agent ↔ sandbox ↔ test gate ↔ RL env/reward)
- [ ] Repo description + topics (`github_settings.ps1` does this)
