# Repo Fix Kit — Terminal Runbook

Copy-paste these blocks into **PowerShell**, in order. Each step says what it changes. Nothing reaches GitHub until a step says **pushes** or **changes GitHub**.

---

## Step 0: One-time tools (2 min)

```powershell
winget install --id GitHub.cli -e
gh auth login                                  # choose GitHub.com, HTTPS, login with browser
pip install git-filter-repo                    # only needed for Step 3
```

## Step 1: Stop the root folder acting as a git repo (local only, reversible)

`c:\Lakki_projects_VSCODE` itself is a git repo pointing at **python-function-mapping**, and every project folder sits inside it. A `git add -A` there would push all your projects into that repo. Rename its `.git` so it's inert (rename back to undo):

```powershell
cd c:\Lakki_projects_VSCODE
git status -sb | Select-Object -First 1       # shows: main...origin/main [ahead 6, behind 3]
Rename-Item .git .git-root-backup
```

## Step 2: Fix files in every repo (local commits only)

```powershell
cd c:\Lakki_projects_VSCODE\portfolio-website\repo-fixes
python fix_repos.py
```

What it does per repo: syncs with GitHub, applies fixes, stages **only** the fixed files, commits locally, and installs `AGENT_TASKS.md` (git-excluded). It clones `fraud-detector` and `nebius_hackathon_Siemens_energy` into `c:\Lakki_projects_VSCODE\` because you have no local clones of them.

Review, then push:

```powershell
git -C "c:\Lakki_projects_VSCODE\Patient_assistant_RAG" show --stat
git -C "c:\Lakki_projects_VSCODE\fraud-detector" show
python fix_repos.py --push                     # PUSHES to GitHub
```

Your uncommitted work is left as-is; commit it yourself when ready:
- `Algorthmic bias evaluation\src\config.py` (fix the path first, since it says `compas_two_years.csv` but the file is `compas-scores-two-years.csv`)
- `geospatial urban analysis\src\analysis.py`
- `Patient_assistant_RAG\data\*.json`
- `Hackathon\New folder\apps\web\...` (SunPath)
- `End-to-End ML project\...` (6 files)

## Step 3: Remove the WhatsApp images from git history (changes GitHub)

First **open and look** at the images:

```powershell
explorer "c:\Lakki_projects_VSCODE\Patient_assistant_RAG\uploads"
```

If any show a real person, document or medical info:

```powershell
cd c:\Lakki_projects_VSCODE\portfolio-website\repo-fixes
.\purge_history.ps1                            # dry run: lists every file to be purged
.\purge_history.ps1 -Apply                     # REWRITES HISTORY + force-pushes

# then re-sync your local clone (keeps your uncommitted work):
cd c:\Lakki_projects_VSCODE\Patient_assistant_RAG
git fetch origin
git reset --keep origin/main
```

## Step 4: GitHub settings (changes GitHub)

Creates `main` on Railwise and sets it as default, writes descriptions and topics, renames repos, archives 2 repos, and deletes the empty `Machine_learning` repo.

```powershell
cd c:\Lakki_projects_VSCODE\portfolio-website\repo-fixes
.\github_settings.ps1                          # dry run
gh auth refresh -h github.com -s delete_repo   # needed for the delete step
.\github_settings.ps1 -Apply
```

`End-to-End_ML_Project` gets **archived** (read-only, reversible with `gh repo unarchive`). You have unfinished local work there; if you plan to finish it, remove it from the archive list in the script first.

After renames, point local clones at the new URLs (old ones redirect, but update anyway):

```powershell
git -C "c:\Lakki_projects_VSCODE\Patient_assistant_RAG"        remote set-url origin https://github.com/lakkireddymahakanth-eng/patient-assistant-rag.git
git -C "c:\Lakki_projects_VSCODE\Hackathon\New folder"         remote set-url origin https://github.com/lakkireddymahakanth-eng/sunpath-ai-solar-copilot.git
git -C "c:\Lakki_projects_VSCODE\online safety project"        remote set-url origin https://github.com/lakkireddymahakanth-eng/online-safety-dsa-analysis.git
git -C "c:\Lakki_projects_VSCODE\Algorthmic bias evaluation"   remote set-url origin https://github.com/lakkireddymahakanth-eng/algorithmic-bias-evaluation.git
git -C "c:\Lakki_projects_VSCODE\geospatial urban analysis"    remote set-url origin https://github.com/lakkireddymahakanth-eng/geospatial-urban-analysis.git
git -C "c:\Lakki_projects_VSCODE\Advanced Stastitics Assignment" remote set-url origin https://github.com/lakkireddymahakanth-eng/advanced-statistics-coursework.git
git -C "c:\Lakki_projects_VSCODE\nebius_hackathon_Siemens_energy" remote set-url origin https://github.com/lakkireddymahakanth-eng/railwise-supplier-risk-agents.git
```

## Step 5: Hand work to a coding agent

**Updates to existing projects:** each clone now has an `AGENT_TASKS.md`. Open the folder and tell the agent:

```powershell
cd "c:\Lakki_projects_VSCODE\Patient_assistant_RAG"
claude "Read AGENT_TASKS.md and the rules it links. Do milestone M1 only, then stop and report."
```

| Folder | Task file covers |
|---|---|
| `Patient_assistant_RAG` | P5: fill empty modules/tests, eval harness, hybrid retrieval, tracing, demo |
| `fraud-detector` | P6: re-baseline, MLflow, FastAPI, drift monitoring, deploy |
| `nebius_hackathon_Siemens_energy` | Railwise: your role, results, demo |
| `RL Project builder` | autodev: measured results, reward-hacking write-up, demo GIF |
| `Hackathon\New folder` | SunPath: README, CI, seed data, demo |
| `online safety project`, `Algorthmic bias evaluation`, `geospatial urban analysis` | data scripts, results, CI |

**New projects:** folders with `AGENTS.md` + `TASKS.md` + `CLAUDE.md` (Claude Code loads them automatically):

```powershell
cd c:\Lakki_projects_VSCODE\dsa-lakehouse-pipeline       # P1 data engineering (start here)
claude "Follow AGENTS.md. Do TASKS.md milestone M0, then stop and report."
```

| Folder | Project |
|---|---|
| `dsa-lakehouse-pipeline` | P1: batch ELT, Dagster + dbt + DuckDB + R2 + Terraform |
| `ask-the-data-agent` | P4: text-to-SQL agent over P1 (flagship) |
| `text2sql-qlora` | P3: QLoRA fine-tune |
| `wiki-edits-streaming` | P2: Redpanda streaming |
| `lakkireddymahakanth-eng.github.io` | Portfolio website |

Suggested order: website M0–M2 → P1 → P4 → RAG (P5) → fraud (P6) → P3 → P2.

Tip: do one milestone per agent session, review the diff, run the tests yourself, then commit. The task files tell the agent never to push or create repos without asking.
