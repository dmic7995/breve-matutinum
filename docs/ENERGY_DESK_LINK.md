# Cross-Repo Link: `breve-matutinum` ↔ `energy-desk`

This repository (`dmic7995/breve-matutinum`, public GitHub Pages) links directly to your private stock desk (`dmic7995/energy-desk`) so any news item mentioning a desk stock offers one-click brief retrieval and brief generation.

## How It Works

1. **Producer (`dmic7995/energy-desk` — W12 `export-breve.yml` / `pipeline/export_breve.py`):**
   - Runs daily at **6:55 AM ET** (and on manual dispatch).
   - Emits `exports/breve/desk_stocks.json`: a public-safe manifest of every stock on the Energy Desk (`Coverage` + `Queue`), its brief readiness (`data/briefs/pdf/`, `research/tickers/<TK>/writeups/`), latest close, and direct action URLs (`retrieve_brief`, `request_brief`, `request_charts`, `local_tabula`).
   - Never exports private newsletter text, `tradify247.json`, or secrets.

2. **Sync into `breve-matutinum` (Daily Gather / Assembly):**
   - During the morning gather/assembly, copy `energy-desk/exports/breve/desk_stocks.json` → `breve-matutinum/data/energy_desk_index.json`.
   - After assembling `index.html` (and `data/archive/YYYY-MM-DD.html`), run:
     ```bash
     python3 tools/add_desk_links.py index.html data/archive/YYYY-MM-DD.html
     ```

3. **Viewer Experience (`tools/desk_links.js`):**
   - Automatically scans **Nuntii** (`ol.items li`, `.ltw-n`, `.ltw-t`, `.tk`) and **Fluxus** (including dynamically rendered items) for any ticker present in `data/energy_desk_index.json`.
   - Appends a Mensura-styled **`Desk Brief: <TK>`** chip inline on matching news items (automatically hidden in print and `?paged=1` US Letter PDF builds).
   - Clicking the chip opens a parchment dialog with four options:
     - **Retrieve Brief (GitHub)** — opens the latest prepared brief PDF/Markdown in `dmic7995/energy-desk` (or `data/briefs/`).
     - **Request / Generate Fresh Brief** — opens the pre-filled `brief-request.yml` Issue Form in `dmic7995/energy-desk`.
     - **Open in Local Energy Desk (Tabula)** — jumps straight to `http://localhost:8770/tabula/#<tk>-weekly` on your Mac.
     - **Copy Gemini / Claude Brief Prompt** — copies a ready-to-paste prompt for retrieving and summarizing the ticker's brief in chat on iPad or Mac.
