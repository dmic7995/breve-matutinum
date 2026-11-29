# Gemini Assembly Instructions (`dmic7995/breve-matutinum`)

> **Audience:** Gemini (via GitHub MCP Server in web/iPad chat, or locally via Antigravity CLI `agy`).  
> **Role:** Assemble the daily **Breve Matutinum** web page, archive, and Fluxus feed from Claude's `data/daily/YYYY-MM-DD/*.json` snapshots plus live repository state from `dmic7995/Cursus` and `dmic7995/Token-Analytics`.

---

## 1. Pre-Flight Check

1. Determine today's date in `America/New_York` (`YYYY-MM-DD`).
2. Read `data/daily/YYYY-MM-DD/ready.json` from `dmic7995/breve-matutinum`.
   - If `ready.json` is missing, report that Claude's 7:15 AM ET gather has not landed yet and stop without overwriting `index.html`.
3. Read all 8 JSON snapshots listed in `ready.json`, plus:
   - `dmic7995/Cursus` (`data/logica/lib.json`, `data/natural/lib.json`, or latest status summary) for **Tabula Laborum** progress.
   - `dmic7995/Token-Analytics` (`data/summary.json`) for optional AI usage telemetry in **Tabula Laborum** / **Hebdomada**.
   - `templates/mensura.css`, `templates/pager.js`, `tools/fluxus.txt` (if present), and `data/archive/index.json`.

---

## 2. Same brief, same look (Daniel, 29 Nov 2026)

- **Content parity.** Today's page carries everything the old Claude scheduled task "Cursus morning brief" put in it: every section listed under *Section Order* below, built from all eight snapshots, with the same depth (the Missa section with its pencil picture, the full Tabula Mercatuum with its nine charts and trend columns, the letters subsection with its themes and To-write table, the bank and analyst tables, the Optiones with working `claude.ai/new?q=…` seeds). If a snapshot marks a source `not_reached`, say so in one calm line where that section would be; never fill the gap from memory.
- **Same look as the artifact.** Start from yesterday's `index.html` on `main` (the page Daniel reads at https://dmic7995.github.io/breve-matutinum/; it carries the design of the former claude.ai artifact). Keep its `<head>` (the embedded base64 fonts and every `<style>`), the tab script, the Fluxus and Archivum code, the midnight *Paratur* logic and the pager byte for byte. Replace only the content blocks inside `<main>` and the `data-date`, `data-rh` and `data-rr` attributes. Never link a CDN, never restyle, never drop the tab script.
- **Today's PDF on the page.** The masthead ends with a download button for today's PDF, hidden in print and in the PDF itself. Add it exactly as `tools/add_pdf_link.py` does: the `<style id="pdf-dl-css">…</style>` and `<script id="pdf-dl-js">…</script>` blocks in `<head>` (the script only matters inside a claude.ai artifact; keep it as is) and, as the last child of `<div class="mast">`, `<p class="dl"><a href="pdf/YYYY-MM-DD.pdf" download="Breve Matutinum YYYY-MM-DD.pdf">Download today’s PDF</a></p>`. In the archive copy the href is `../../pdf/YYYY-MM-DD.pdf`. Copy both blocks from yesterday’s page.

## 3. Editorial & House Style Rules (Strict)

- **Mensura Visual Template:** Use `templates/mensura.css` and `templates/pager.js` verbatim (`#F7F0DE` cream paper, `#22190F` ink, `#A11A1E` crimson, double frame with corner diamonds, `UnifrakturMaguntia` masthead/drop cap, `IM FELL English SC` labels, `EB Garamond` body, booktabs tables, `.optio` boxes, closing `✠`).
- **Pre-1955 Catholic Sources Only:** Copy the Latin Introit, Collect, Gospel epigraph, and saint life directly from `saint_mass.json`. Never substitute post-1955 or memory-recalled liturgical text.
- **No Study Questions:** Never add `Quaestio`, `Repetitio`, review questions, or flashcard drills.
- **No Investment Advice:** No price targets and no buy/sell language. Frame all read-throughs as factual context and writing questions.
- **Voice:** Observe and hand over. No commands ("you need to"), no apologies, no filler ("you've got this!"), no scolding ("still/again/finally").
- **Section Order (Tabs & PDF):**
  1. **Domus:** Masthead + Headline + SVG Terrain + 3 Acts + Calendarium + *Missa et Sanctus Diei* + Moduli cards
  2. **Tabula Laborum:** Work at a glance (Ordo day counter, Logica, Philosophia Naturalis, Library refs, Scheduled tasks, Artifacts, Library ping, Mercatus)
  3. **Quae te exspectant:** *Labores Sabbati* (Fri preview / Sat), *Quae te exspectant* (Needs you), *Perfecta* (Resolved/Done)
  4. **Examina:** *Examina* (until 11 Dec 2026) + *Hebdomada* (Mondays, 3P format: Progress / Plans / Problems)
  5. **Mercatus:** *Tabula Mercatuum* (9 commodity charts, 5Y/1Y/1M/1W/1D sparklines, 8 AM ET pre-bell, Rates, Coverage & To-write stocks with `÷ Gold`)
  6. **Nuntii:** Opens with *The week in your letters* (4–6 themes + To-write table), then Watchlist, Petroleum Engineering, S&P Global & McKinsey, The Banks (3-row packed tables), Analysts & Institutes, Worth Reading
  7. **Fluxus:** Built client-side from `data/feed.json` (wire + Proton Mail letters merged, filtered by Topic/Source/Name)
  8. **Optiones:** 3–6 `.optio` boxes with imperative labels (≤5 words) and self-contained work-order seeds
  9. **Archivum:** Built client-side from `data/archive/index.json`

---

## 4. Output Files to Commit (`main`)

In a single `push_files` commit (`chore(brief): assemble Breve Matutinum YYYY-MM-DD`):

1. `index.html` — Complete self-contained tabbed Mensura page with `<main data-date="YYYY-MM-DD" ...>`.
2. `data/archive/YYYY-MM-DD.html` — Archive copy of today's `index.html`, identical except that the PDF button's href is `../../pdf/YYYY-MM-DD.pdf`.
3. `data/archive/index.json` — Updated with today's row (`{date, feast, gold, wti, silver, spx, us10y, href: "data/archive/YYYY-MM-DD.html", pdf: "pdf/YYYY-MM-DD.pdf"}`), newest first.
4. `data/feed.json` — Merged 7-day Fluxus feed following the `cursus-morning-brief` schema (`{built, from, to, sources, rules, items}`).

Pushing `index.html` automatically triggers `.github/workflows/build-pdf.yml`, which renders the US Letter PDF and commits it as `pdf/YYYY-MM-DD.pdf` about three to five minutes later. Don't commit a PDF yourself.

## 5. Offer the PDF

When the assembly is pushed, give Daniel today's PDF: wait for `pdf/YYYY-MM-DD.pdf` to appear on `main` (check every minute, up to ten minutes), then reply with the link https://github.com/dmic7995/breve-matutinum/blob/main/pdf/YYYY-MM-DD.pdf (and attach the file if your interface can). If it hasn't appeared, say the build is still running and give the link anyway. Claude's 7:55 AM watchdog also sends the same PDF to Daniel's iPad. The repo is public and published at https://dmic7995.github.io/breve-matutinum/: never commit email addresses, passwords, tokens or Proton message ids.
