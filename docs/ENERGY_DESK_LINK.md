# Energy Desk ↔ Breve Matutinum Brief Link

Whenever a stock mentioned in **Nuntii** or **Fluxus** (`<span class="tk">...</span>` or `.fx-tk`) is tracked on `dmic7995/energy-desk`, `tools/desk_brief_links.js` turns that ticker into an interactive Mensura trigger (`psx ↗`).

## What the Viewer Gets on Click
- **Prepared brief on file:** One-click **Retrieve Brief (PDF) ↗** (and **Workbook (.xlsx) ↗** when available) directly from `dmic7995/energy-desk`, plus **Refresh Brief ↗**.
- **No brief compiled yet:** One-click **Request Brief on GitHub ↗** opening `dmic7995/energy-desk`'s pre-filled `brief-request.yml` issue form (`Brief: <TK>`), which kicks off W6 (`sec-fred-pipeline.yml`) and W8 (`brief-assemble-gemini.yml` with Mercatuum pattern charts).
- **Local / Hosted Desk Jump:** Direct buttons for **Open Desk Briefs** (`#briefs?ticker=<TK>`) and **Tabula Chart** (`#tabula?ticker=<TK>`), with a saved **Desk URL** setting (`http://localhost:8770` by default).
- **Print / PDF safety:** Automatically disabled in `?paged=1` and `@media print` so `Breve Matutinum.pdf` stays untouched.

## Daily Sync Step (for Claude Gather & Gemini Assembly)
1. Copy `dmic7995/energy-desk/exports/breve/desk_index.json` → `dmic7995/breve-matutinum/data/desk_index.json`.
2. After writing `index.html`, run:
   ```bash
   python3 tools/add_desk_links.py index.html
   ```
