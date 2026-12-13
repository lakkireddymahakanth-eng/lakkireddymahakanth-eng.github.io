# AGENT_TASKS — Geospatial Urban Analysis (Nairobi)

Rules: `c:\Lakki_projects_VSCODE\portfolio-website\agent-kit\COMMON_RULES.md`. This file is git-excluded (local only).

## Context (verified 2026-12-13)
- Your local clone has an uncommitted deletion of 17 lines in `src/analysis.py`. Ask the user whether to keep it before changing that file.
- The parent folder `c:\Lakki_projects_VSCODE` is a separate git repo that also tracks this folder (commit "Track large TIFF file with Git LFS"). Work only inside this clone's own git.

## Tasks
- [ ] `scripts/download_data.py` for the WorldPop GeoTIFF (URL is in the README); don't commit the raster
- [ ] Save maps/plots to `outputs/` and embed 2–3 in the README with key findings
- [ ] Interactive map (folium/kepler.gl → static HTML) published via GitHub Pages
- [ ] Pin requirements, smoke test on a tiny synthetic raster, CI
