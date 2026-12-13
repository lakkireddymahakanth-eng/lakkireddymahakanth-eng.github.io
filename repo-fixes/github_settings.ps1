<#
Repo-level GitHub settings: default branch, renames, descriptions, topics, archive, delete.

Requires GitHub CLI:   winget install --id GitHub.cli   then   gh auth login
Deleting also needs:   gh auth refresh -h github.com -s delete_repo

  .\github_settings.ps1           # DRY RUN: prints what it would do
  .\github_settings.ps1 -Apply    # actually does it

Run fix_repos.py --push FIRST (that script uses the old repo names).
GitHub redirects old repo URLs after a rename, but update local clones anyway:
  git remote set-url origin https://github.com/<user>/<new-name>.git
#>
param([switch]$Apply)

$ErrorActionPreference = 'Stop'
$U = 'lakkireddymahakanth-eng'

function Invoke-Step([string]$What, [scriptblock]$Do) {
    if ($Apply) { Write-Host "-> $What" -ForegroundColor Cyan; & $Do }
    else { Write-Host "[dry-run] $What" -ForegroundColor Yellow }
}

if ($Apply -and -not (Get-Command gh -ErrorAction SilentlyContinue)) {
    throw 'gh not found. Install with: winget install --id GitHub.cli ; then: gh auth login'
}

# 1. Railwise: the repo only has branch 'docs/comprehensive-readme'. Create 'main' from it and make it default.
$R = "$U/nebius_hackathon_Siemens_energy"
Invoke-Step "create branch main in $R and set it as default" {
    $sha = gh api "repos/$R/git/ref/heads/docs/comprehensive-readme" --jq '.object.sha'
    gh api "repos/$R/git/refs" -f ref='refs/heads/main' -f sha=$sha | Out-Null
    gh repo edit $R --default-branch main
}

# 2. Renames + descriptions + topics.   old name => new name, description, topics
$repos = [ordered]@{
    'nebius_hackathon_Siemens_energy' = @('railwise-supplier-risk-agents',
        'Multi-agent supplier-risk intelligence for rail procurement: FastAPI agents, guardrails, CI evals, Next.js UI (Nebius hackathon).',
        'llm,ai-agents,fastapi,nextjs,rag,evals')
    'Reinforcement-Learning-Coding-Agent' = @('Reinforcement-Learning-Coding-Agent',
        'autodev: local-LLM coding agent with a Docker sandbox, pytest gate, and RL environment with hidden tests against reward hacking.',
        'reinforcement-learning,llm,code-generation,ai-agents,docker')
    'PATIENT_ASSISTANT_RAG' = @('patient-assistant-rag',
        'Voice and multimodal RAG health assistant over clinical diabetes guidelines (ChromaDB, Whisper, Streamlit, Docker).',
        'rag,llm,chromadb,whisper,streamlit,healthcare')
    'rienco' = @('sunpath-ai-solar-copilot',
        'SunPath AI: solar sales co-pilot with a Next.js frontend and FastAPI backend.',
        'fastapi,nextjs,llm,sql')
    'Online-Safety-Project' = @('online-safety-dsa-analysis',
        'Analysis of EU Digital Services Act moderation decisions and Jigsaw toxicity data.',
        'data-analysis,content-moderation,responsible-ai,pandas')
    'algorithmic-bais-evaluation-' = @('algorithmic-bias-evaluation',
        'Measuring and mitigating algorithmic bias (TPR/FPR/selection-rate parity) on COMPAS and UCI Adult.',
        'fairness,responsible-ai,machine-learning,scikit-learn')
    'Geospatial-urban-analysis' = @('geospatial-urban-analysis',
        'Nairobi urban sustainability: WorldPop rasters, OpenStreetMap features and Open-Meteo climate data.',
        'geospatial,geopandas,rasterio,osmnx')
    'fraud-detector' = @('fraud-detector',
        'Credit-card fraud classification on imbalanced data: scikit-learn pipelines, GridSearchCV, precision/recall/PR-AUC.',
        'machine-learning,fraud-detection,scikit-learn,imbalanced-learn')
    'python-ideal-function-mapping' = @('python-ideal-function-mapping',
        'IU DLMDSPWP01: least-squares ideal-function selection, SQLite storage, Bokeh visualisation, unit tests.',
        'python,sqlite,bokeh,coursework')
    'Advanced-Stastitics-Assignment' = @('advanced-statistics-coursework',
        'Statistics coursework: Poisson, negative binomial, polynomial fits, Bayesian posterior.',
        'statistics,python,coursework')
}

foreach ($old in $repos.Keys) {
    $new, $desc, $topics = $repos[$old]
    Invoke-Step "describe $old" {
        gh repo edit "$U/$old" --description $desc
        foreach ($t in $topics.Split(',')) { gh repo edit "$U/$old" --add-topic $t | Out-Null }
    }
    if ($new -cne $old) {   # case-sensitive, so case-only renames are applied too
        Invoke-Step "rename $old -> $new" { gh repo rename $new --repo "$U/$old" --yes }
    }
}

# 3. Archive low-signal repos (read-only, still visible, reversible).
foreach ($r in @('python-function-mapping', 'End-to-End_ML_Project')) {
    # End-to-End_ML_Project: every file in SRC/ is empty. Archive it, or delete it with the step below.
    Invoke-Step "archive $r" { gh repo archive "$U/$r" --yes }
}

# 4. Delete the empty repo. This is IRREVERSIBLE.
Invoke-Step "DELETE $U/Machine_learning (contains only an empty README)" {
    gh repo delete "$U/Machine_learning" --yes
}

if (-not $Apply) { Write-Host "`nDry run only. Re-run with -Apply to make these changes." }
