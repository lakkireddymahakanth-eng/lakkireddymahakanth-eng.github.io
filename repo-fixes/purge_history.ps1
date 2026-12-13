<#
Removes files from ALL git history and force-pushes. Use it for PATIENT_ASSISTANT_RAG/uploads
if those images contain any real person or real medical data. fix_repos.py only removes them
from the latest commit, so they stay downloadable from older commits until you run this.

Requirements:  pip install git-filter-repo
Run:           .\purge_history.ps1                 # dry run, lists what would be purged
               .\purge_history.ps1 -Apply          # rewrites history + force-pushes

WARNING: rewrites every commit hash and force-pushes main. Anyone else with a clone must re-clone.
Run it AFTER fix_repos.py --push and BEFORE github_settings.ps1 renames the repo,
or pass -Repo with the new name.
#>
param(
    [string]$Repo = 'PATIENT_ASSISTANT_RAG',
    [string[]]$Paths = @('uploads/', 'storage/', 'response.mp3', 'temp_audio.wav'),
    [switch]$Apply
)

$ErrorActionPreference = 'Stop'
$U = 'lakkireddymahakanth-eng'
$dir = Join-Path $PSScriptRoot "_purge\$Repo.git"

if (Test-Path $dir) { Remove-Item -Recurse -Force $dir }   # scratch mirror created by this script
git clone --mirror "https://github.com/$U/$Repo.git" $dir
if (-not $?) { throw 'clone failed' }

Write-Host "`nFiles in history under the purge paths:"
foreach ($p in $Paths) { git -C $dir log --all --name-only --format='' -- $p | Sort-Object -Unique }

if (-not $Apply) { Write-Host "`nDry run. Re-run with -Apply to purge and force-push."; return }

$filterArgs = @('--force')
foreach ($p in $Paths) { $filterArgs += @('--path', $p) }
$filterArgs += '--invert-paths'
Push-Location $dir
try {
    git filter-repo @filterArgs
    git remote add origin "https://github.com/$U/$Repo.git"
    git push --force origin --all    # not --mirror: GitHub rejects pushes to read-only refs/pull/*
    git push --force origin --tags
} finally { Pop-Location }

Write-Host "Done. Delete and re-clone any local copies of $Repo."
