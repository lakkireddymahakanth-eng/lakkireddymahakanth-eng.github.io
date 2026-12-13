"""Fix the code/file mistakes found in the GitHub audit, inside your REAL local clones.

Usage (from this folder):
    python fix_repos.py                       # sync with GitHub, apply fixes, commit LOCALLY
    python fix_repos.py --only fraud-detector
    python fix_repos.py --push                # push the cleanup commits (after reviewing)
    python fix_repos.py --root D:/copy         # run against a different projects folder (testing)

Safety rules this script follows:
  * Never pushes unless you pass --push.
  * Never stages your work-in-progress: only the files it fixes are staged (no `git add -A`).
  * Never overwrites a file you have uncommitted edits in; that fix is skipped and reported.
  * Skips a repo if you already have staged changes, or if it diverged from GitHub in a way
    it can't resolve safely.
  * Repos with no local clone are cloned into <root>/<repo-name>.

Run this BEFORE github_settings.ps1 (that script renames repos).
"""
from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
from pathlib import Path

USER = "lakkireddymahakanth-eng"
HERE = Path(__file__).resolve().parent
FILES = HERE / "files"
DEFAULT_ROOT = Path(r"c:\Lakki_projects_VSCODE")

# GitHub repo name -> local folder (relative to root). Missing folders get cloned there.
LOCAL = {
    "fraud-detector": "fraud-detector",
    "PATIENT_ASSISTANT_RAG": "Patient_assistant_RAG",
    "Online-Safety-Project": "online safety project",
    "rienco": "Hackathon/New folder",
    "Advanced-Stastitics-Assignment": "Advanced Stastitics Assignment",
    "algorithmic-bais-evaluation-": "Algorthmic bias evaluation",
    "Geospatial-urban-analysis": "geospatial urban analysis",
    "python-ideal-function-mapping": "python-ideal-function-mapping",
    "nebius_hackathon_Siemens_energy": "nebius_hackathon_Siemens_energy",
    "Reinforcement-Learning-Coding-Agent": "RL Project builder",
}
TASKS_DIR = HERE.parent / "agent-kit" / "existing"

COMMON_IGNORE = [
    "__pycache__/", "*.py[cod]", ".env", ".venv/", "venv/",
    ".ipynb_checkpoints/", ".pytest_cache/", ".ruff_cache/",
]
COMMIT_MSG = "chore: repo cleanup (gitignore, untrack generated files, fix broken files)"


class Skip(Exception):
    pass


def git(repo: Path, *args: str, check: bool = True) -> str:
    res = subprocess.run(["git", "-C", str(repo), *args], capture_output=True, text=True,
                         encoding="utf-8", errors="replace")
    if check and res.returncode != 0:
        raise RuntimeError(f"git {' '.join(args)} failed in {repo}:\n{res.stderr.strip()}")
    return res.stdout


class Ctx:
    def __init__(self, repo: Path):
        self.repo = repo
        self.notes: list[str] = []
        self.touched: list[str] = []
        self.dirty = self._dirty_paths()

    def _dirty_paths(self) -> set[str]:
        out = git(self.repo, "status", "--porcelain", "-z", "--untracked-files=no")
        paths, items, i = set(), out.split("\0"), 0
        while i < len(items):
            entry = items[i]
            if len(entry) > 3:
                paths.add(entry[3:])
                if entry[0] in "RC":  # rename/copy: next item is the source path
                    i += 1
            i += 1
        return paths

    def writable(self, rel: str) -> bool:
        if rel in self.dirty:
            self.notes.append(f"SKIPPED {rel}: you have uncommitted edits in it, so fix manually")
            return False
        return True

    def path(self, rel: str) -> Path:
        return self.repo / rel

    def wrote(self, rel: str) -> None:
        self.touched.append(rel)


# --------------------------------------------------------------------------- repo setup / sync
def prepare(root: Path, name: str) -> Path:
    repo = root / LOCAL[name]
    if not (repo / ".git").exists():
        if repo.exists() and any(repo.iterdir()):
            raise Skip(f"{repo} exists but is not a git clone")
        print(f"  cloning into {repo}")
        subprocess.run(["git", "clone", "-q", f"https://github.com/{USER}/{name}.git", str(repo)],
                       check=True)
        return repo

    if git(repo, "diff", "--cached", "--name-only").strip():
        raise Skip("you have STAGED changes; commit or unstage them first")
    git(repo, "fetch", "-q", "origin")
    ahead = int(git(repo, "rev-list", "--count", "@{u}..HEAD").strip())
    behind = int(git(repo, "rev-list", "--count", "HEAD..@{u}").strip())
    if behind and not ahead:
        git(repo, "merge", "--ff-only", "-q", "@{u}")
        print(f"  pulled {behind} commit(s) from GitHub")
    elif behind and ahead:
        # Only safe case: every file your local-only commits changed is identical on GitHub.
        base = git(repo, "merge-base", "HEAD", "@{u}").strip()
        files = git(repo, "diff", "--name-only", base, "HEAD").split()
        same = subprocess.run(["git", "-C", str(repo), "diff", "--quiet", "HEAD", "@{u}", "--", *files]
                              ).returncode == 0
        if not same:
            raise Skip(f"diverged from GitHub ({ahead} local / {behind} remote commits); "
                       "resolve with `git pull --rebase` first")
        git(repo, "reset", "--keep", "@{u}")  # keeps uncommitted work; aborts on conflict
        print(f"  dropped {ahead} local commit(s) whose changes are already on GitHub; "
              f"now at GitHub's latest")
    return repo


# --------------------------------------------------------------------------- fix helpers
def ensure_gitignore(c: Ctx, extra: list[str] | None = None) -> None:
    if not c.writable(".gitignore"):
        return
    gi = c.path(".gitignore")
    existing = gi.read_text(encoding="utf-8", errors="replace") if gi.exists() else ""
    have = {line.strip() for line in existing.splitlines()}
    missing = [p for p in COMMON_IGNORE + (extra or []) if p not in have]
    if missing:
        sep = "" if not existing or existing.endswith("\n") else "\n"
        gi.write_text(existing + sep + "\n# added by repo cleanup\n" + "\n".join(missing) + "\n",
                      encoding="utf-8")
        c.wrote(".gitignore")


def untrack(c: Ctx, *paths: str) -> None:
    """Stop tracking (files stay on disk)."""
    for p in paths:
        git(c.repo, "rm", "-r", "--cached", "--quiet", "--ignore-unmatch", "--", p)


def untrack_pycache(c: Ctx) -> None:
    for f in git(c.repo, "ls-files").splitlines():
        if "__pycache__/" in f or f.endswith((".pyc", ".pyo")):
            git(c.repo, "rm", "--cached", "--quiet", "--", f)


def remove_if_empty(c: Ctx, rel: str) -> None:
    p = c.path(rel)
    if p.exists() and not p.read_text(encoding="utf-8", errors="replace").strip() and c.writable(rel):
        git(c.repo, "rm", "--quiet", "--", rel)
        c.notes.append(f"removed empty, unused {rel}")


def dedupe(c: Ctx, rel: str) -> None:
    p = c.path(rel)
    if not p.exists() or not c.writable(rel):
        return
    body = p.read_text(encoding="utf-8").strip()
    half = len(body) // 2
    first, second = body[:half].strip(), body[half:].strip()
    if body and first == second:
        p.write_text(first + "\n", encoding="utf-8")
        c.wrote(rel)
        c.notes.append(f"de-duplicated {rel} (whole file was pasted twice)")


def copy_in(c: Ctx, src_rel: str, dst_rel: str, note: str) -> None:
    if not c.writable(dst_rel):
        return
    dst = c.path(dst_rel)
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(FILES / src_rel, dst)
    c.wrote(dst_rel)
    c.notes.append(note)


def strip_utf16_tail(c: Ctx, rel: str) -> None:
    p = c.path(rel)
    if not p.exists() or not c.writable(rel):
        return
    data = p.read_bytes()
    idx = data.find(b"\x00")
    if idx == -1 or data.startswith((b"\xff\xfe", b"\xfe\xff")):
        return
    p.write_bytes(data[: data.rfind(b"\n", 0, idx) + 1].rstrip() + b"\n")
    c.wrote(rel)
    c.notes.append(f"{rel}: removed garbled UTF-16 line")


# --------------------------------------------------------------------------- per-repo fixes
def fix_fraud_detector(c: Ctx) -> None:
    for f in ["data_loader", "models", "pipeline", "preprocessing", "train", "utils"]:
        dedupe(c, f"src/{f}.py")
    copy_in(c, "fraud-detector/evaluate.py", "src/evaluate.py",
            "src/evaluate.py: removed duplicate imports, added PR-AUC + confusion counts")
    rel = "src/models.py"
    if c.writable(rel):
        m = c.path(rel).read_text(encoding="utf-8")
        if "RANDOM_STATE" not in m:
            m = m.replace("from sklearn.ensemble import RandomForestClassifier",
                          "from sklearn.ensemble import RandomForestClassifier\n\n"
                          "from src.config import RANDOM_STATE", 1)
            m = m.replace("LogisticRegression(max_iter=1000)",
                          "LogisticRegression(max_iter=1000, random_state=RANDOM_STATE)")
            m = m.replace("RandomForestClassifier()",
                          "RandomForestClassifier(random_state=RANDOM_STATE, n_jobs=-1)")
            c.path(rel).write_text(m, encoding="utf-8")
            c.wrote(rel)
            c.notes.append("src/models.py: seeded models so results are reproducible")
    copy_in(c, "fraud-detector/README.md", "README.md", "README.md written (was empty)")
    ensure_gitignore(c, ["data/*.csv"])
    untrack_pycache(c)


def fix_patient_rag(c: Ctx) -> None:
    # .github/ci.yml is 0 bytes and .github/workflows is an empty FILE, so CI never ran.
    if (c.repo / ".github/workflows").is_file():
        git(c.repo, "rm", "--quiet", "--", ".github/workflows")
    git(c.repo, "rm", "--quiet", "--ignore-unmatch", "--", ".github/ci.yml")
    copy_in(c, "patient-rag/ci.yml", ".github/workflows/ci.yml",
            "replaced empty .github/ci.yml + bogus workflows file with a real CI workflow")
    untrack(c, "uploads", "storage", "response.mp3", "temp_audio.wav")
    ensure_gitignore(c, ["uploads/", "storage/", "*.mp3", "*.wav"])
    c.notes.append("stopped tracking uploads/, storage/ (Chroma DB), response.mp3, temp_audio.wav "
                   "(files stay on your disk)")
    c.notes.append("uploads/ is still in git HISTORY: run purge_history.ps1 if it holds real data")
    untrack_pycache(c)


def fix_online_safety(c: Ctx) -> None:
    untrack(c, "data/dsa", "data/jigsaw.csv")
    ensure_gitignore(c, ["data/dsa/", "data/*.csv"])
    copy_in(c, "online-safety/data_README.md", "data/README.md",
            "stopped tracking ~53 MB raw CSVs; added data/README.md with download steps")
    untrack_pycache(c)


def fix_rienco(c: Ctx) -> None:
    strip_utf16_tail(c, "README.md")
    ensure_gitignore(c, ["node_modules/", ".next/"])
    untrack_pycache(c)


def fix_statistics(c: Ctx) -> None:
    copy_in(c, "statistics/README.md", "README.md", "README.md rewritten as UTF-8")
    ensure_gitignore(c)
    untrack_pycache(c)


def fix_bias(c: Ctx) -> None:
    # src/config.py is NOT touched: your local copy has real content. Commit it yourself.
    remove_if_empty(c, "src/utils.py")
    ensure_gitignore(c)
    untrack_pycache(c)


def fix_geospatial(c: Ctx) -> None:
    remove_if_empty(c, "src/utils.py")
    ensure_gitignore(c)
    untrack_pycache(c)


def fix_generic(c: Ctx) -> None:
    ensure_gitignore(c)
    untrack_pycache(c)


def fix_none(c: Ctx) -> None:
    """No file fixes; repo is only here to receive AGENT_TASKS.md."""


def install_agent_tasks(repo: Path, name: str) -> str | None:
    """Copy the coding-agent task list in as AGENT_TASKS.md, git-excluded so it is never pushed."""
    src = TASKS_DIR / f"{name}.md"
    if not src.exists():
        return None
    shutil.copyfile(src, repo / "AGENT_TASKS.md")
    exclude = repo / ".git" / "info" / "exclude"
    exclude.parent.mkdir(parents=True, exist_ok=True)
    text = exclude.read_text(encoding="utf-8") if exclude.exists() else ""
    if "AGENT_TASKS.md" not in text.splitlines():
        exclude.write_text(text + ("" if text.endswith("\n") or not text else "\n")
                           + "AGENT_TASKS.md\n", encoding="utf-8")
    return "AGENT_TASKS.md installed (local only, git-excluded)"


FIXES = {
    "fraud-detector": fix_fraud_detector,
    "PATIENT_ASSISTANT_RAG": fix_patient_rag,
    "Online-Safety-Project": fix_online_safety,
    "rienco": fix_rienco,
    "Advanced-Stastitics-Assignment": fix_statistics,
    "algorithmic-bais-evaluation-": fix_bias,
    "Geospatial-urban-analysis": fix_geospatial,
    "python-ideal-function-mapping": fix_generic,
    "nebius_hackathon_Siemens_energy": fix_none,
    "Reinforcement-Learning-Coding-Agent": fix_none,
}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", nargs="*")
    ap.add_argument("--push", action="store_true")
    ap.add_argument("--root", type=Path, default=DEFAULT_ROOT)
    args = ap.parse_args()

    for name, fn in FIXES.items():
        if args.only and name not in args.only:
            continue
        print(f"\n=== {name}  ({args.root / LOCAL[name]})")
        try:
            if args.push:
                repo = args.root / LOCAL[name]
                ahead = git(repo, "rev-list", "--count", "@{u}..HEAD").strip()
                if ahead == "0":
                    print("  nothing to push")
                else:
                    git(repo, "push", "-q")
                    print(f"  pushed {ahead} commit(s)")
                continue

            c = Ctx(prepare(args.root, name))
            fn(c)
            if note := install_agent_tasks(c.repo, name):
                c.notes.append(note)
            if c.touched:
                git(c.repo, "add", "--", *c.touched)
            for n in c.notes:
                print("  -", n)
            if subprocess.run(["git", "-C", str(c.repo), "diff", "--cached", "--quiet"]).returncode:
                git(c.repo, "commit", "-q", "-m", COMMIT_MSG)
                stat = git(c.repo, "show", "--stat", "--format=", "HEAD").strip().splitlines()
                print(f"  committed locally ({stat[-1].strip()})")
            else:
                print("  nothing to change")
            left = git(c.repo, "status", "--porcelain", "--untracked-files=no").strip()
            if left:
                print(f"  your uncommitted work is untouched ({len(left.splitlines())} file(s))")
        except Skip as e:
            print(f"  SKIPPED: {e}")
        except RuntimeError as e:
            print(f"  ERROR: {e}")

    if not args.push:
        print("\nReview:  git -C \"<folder>\" show --stat     then:  python fix_repos.py --push")
    return 0


if __name__ == "__main__":
    sys.exit(main())
