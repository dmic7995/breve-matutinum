# Breve Matutinum (`dmic7995/breve-matutinum`)

**Read it:** https://dmic7995.github.io/breve-matutinum/ (today's brief; each day's PDF in `pdf/`).

Dual-model daily morning brief in the **Mensura, Numerus, Pondus** house style:
- **Claude (Gatherer & Timed Triggers):** Runs scheduled collection at **7:15 AM ET**, commits structured daily JSON snapshots (`data/daily/YYYY-MM-DD/*.json`, finishing with `ready.json`), and runs a **7:55 AM ET watchdog** with iPad push notifications and automatic fallback assembly.
- **Gemini (Assembler via GitHub MCP Server / `agy`):** Reads the daily JSON snapshots alongside `dmic7995/Cursus` and `dmic7995/Token-Analytics`, writes the editorial prose, assembles `index.html`, updates `data/archive/index.json` and `data/feed.json`, and commits back to `main`.
- **GitHub Actions (PDF Compiler):** Automatically renders `Breve Matutinum.pdf` (US Letter, `8.5in × 11in`, embedded Mensura fonts) via Playwright whenever `index.html` is updated.

## Repository Layout

```text
breve-matutinum/
├── CLAUDE_INSTRUCTIONS_BREVE_MATUTINUM.md  # Handoff instructions & timed pings for Claude
├── GEMINI.md                               # Assembly instructions for Gemini (MCP / agy)
├── BREVE_MATUTINUM_ARCHITECTURE.md         # System architecture, activation & iPad access
├── calendar/
│   └── breve-matutinum-daily-trigger.ics   # Recurring 7:41 AM ET Calendar trigger
├── docs/                                   # Static reference docs (Ordo, Horarium, Examina, Labores Sabbati)
├── data/
│   ├── daily/YYYY-MM-DD/                   # Daily JSON snapshots written by Claude (ready.json last)
│   ├── archive/                            # Archived daily HTML briefs + index.json
│   ├── feed.json                           # Merged Fluxus feed (wire + Proton Mail letters)
│   └── task-runs.json                      # Recurring task run history
├── templates/
│   ├── mensura.css                         # Verbatim Mensura house-style stylesheet
│   └── pager.js                            # US Letter (?paged=1) pagination script
├── tools/
│   └── render_pdf.mjs                      # Playwright US Letter PDF renderer
├── workflows/
│   └── build-pdf.yml                       # Stage -> move to .github/workflows/build-pdf.yml on Mac
└── index.html                              # Latest assembled daily brief (tabbed web view)
```

## Quick Activation

1. **Hand off to Claude:** Open your Claude Toolkit project and point Claude to `CLAUDE_INSTRUCTIONS_BREVE_MATUTINUM.md` to migrate your Ordo/Horarium/Examina docs and configure the 7:15 AM ET and 7:55 AM ET timed pings.
2. **Import the Calendar Trigger:** Double-click `calendar/breve-matutinum-daily-trigger.ics` on your Mac or iPad to add the daily **7:41 AM ET** assembly trigger to Apple Calendar or Google Calendar.
3. **Activate the PDF Workflow (one-time on Mac):**
   ```bash
   git clone https://github.com/dmic7995/breve-matutinum.git
   cd breve-matutinum
   mkdir -p .github/workflows && mv workflows/build-pdf.yml .github/workflows/ && rmdir workflows
   git add -A && git commit -m "ci: activate Playwright PDF build workflow" && git push
   ```
