# Gemini Assembly Instructions (`dmic7995/breve-matutinum`)

> **Audience:** Gemini (locally via Antigravity CLI `agy` — automated at 08:10 AM ET via `tools/run_breve_agy.sh`).  
> **Role:** Assemble the daily **Breve Matutinum** web page, archive, and Fluxus feed from `Memoria`'s `data/daily/YYYY-MM-DD/inbox_letters.json`, `energy-desk`'s `exports/breve/` (`markets.json`, `wire_news.json`, `desk_stocks.json`), `Cursus`, and `Token-Analytics`.

---

## 1. Pre-Flight Check

1. Determine today's date in `America/New_York` (`YYYY-MM-DD`).
2. Run `python3 tools/sync_daily_inputs.py` (or read `data/daily/YYYY-MM-DD/` directly) to pull fresh `energy-desk` markets/wire data and refresh `digests` in `inbox_letters.json`.
   - If an optional snapshot is missing, note it calmly in one line rather than halting the entire brief.
3. Read all 8 JSON snapshots listed in `ready.json`, plus:
   - `dmic7995/Cursus` (`data/logica/lib.json`, `data/natural/lib.json`, or latest status summary) for **Tabula Laborum** progress.
   - `dmic7995/Token-Analytics` (`data/summary.json`) for optional AI usage telemetry in **Tabula Laborum** / **Hebdomada**.
   - `templates/mensura.css`, `templates/pager.js`, `tools/fluxus.txt` (if present), and `data/archive/index.json`.

---

## 2. Same brief, same look (Daniel, 29 Nov 2026)

- **Content parity.** Today's page carries everything the old Claude scheduled task "Cursus morning brief" put in it: every section listed under *Section Order* below, built from all eight snapshots, with the same depth (the Missa section with its pencil picture, the full Tabula Mercatuum with its nine charts and trend columns, the letters subsection with its themes and To-write table, the bank and analyst tables, the Optiones with working `claude.ai/new?q=…` seeds). If a snapshot marks a source `not_reached`, say so in one calm line where that section would be; never fill the gap from memory.
- **Consistent Mensura design.** Start from yesterday's `index.html` on `main` (https://dmic7995.github.io/breve-matutinum/). Keep the Mensura visual system (`templates/mensura.css`, `templates/pager.js`, embedded fonts, tabs, Fluxus, Archivum, and PDF download link) intact, and you may fix layout/CSS/JS bugs cleanly when needed rather than bolting on post-deploy hacks. Keep daily content separated in `data/daily/YYYY-MM-DD/*.json` and `data/feed.json`.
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
  4. **Examina:** *Examina* (until 10 Dec 2026) + *Hebdomada* (Mondays, 3P format: Progress / Plans / Problems)
  5. **Mercatus:** *Tabula Mercatuum* (9 commodity charts, 5Y/1Y/1M/1W/1D sparklines, 8 AM ET pre-bell, Rates, Coverage & To-write stocks with `÷ Gold`)
  6. **Nuntii:** Opens with *The week in your letters* (4–6 themes + To-write table), then Watchlist, Petroleum Engineering, S&P Global & McKinsey, The Banks (3-row packed tables), Analysts & Institutes, Worth Reading
  7. **Fluxus:** Built client-side from `data/feed.json` (wire + Proton Mail letters merged, filtered by Topic/Source/Name)
  8. **Optiones:** 3–6 `.optio` boxes with imperative labels (≤5 words) and self-contained work-order seeds
  9. **Archivum:** Built client-side from `data/archive/index.json`

## 3a. Citations, own words and charts (Daniel, 6 Dec 2026)

- **Own words.** Facts in `inbox_letters.json` are already summaries; write the brief from them. Never paste sentences from a letter or article; at most one direct quote per item, under 15 words, taken from the fact's `quote` field.
- **Cite every claim.** Each Nuntii, Mercatus and "week in your letters" claim gets a superscript number linking to the fact's `anchor` (else `cite.url`, else `web`). At the end of each section, a *Fontes* list: `n. Source, *Title*, D Mon YYYY, loc` (e.g. "1. AFE Leaks, *Morning Pulse*, 3 Dec 2026, ¶4"). Two sources that disagree are both cited.
- **Charts.** Describe each chart in one sentence from `chart_note`, cite it (`cite.loc` such as "chart 2"), and add `<a class="chart-link" href="{chart_link}">view chart</a>`. Never embed, copy or re-host the image: `chart_link` points to the private memoria-litterarum repo and opens only for Daniel. A private copy with charts inline is built on his Mac after assembly.
- Facts marked `by: "agy"` came from full articles; prefer them over the letter's teaser when both cover the same point.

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

## Local models (agy)

agy can call the `local-models` MCP server: GLM-OCR (`ocr`), Qwen3-Embedding (`semantic_rank`, `embed_file`) and FinBERT (`sentiment`), running locally on the Mac's CPU. Read **docs/local-models.md** before using them; its rules apply here.

<!-- skills:start (generated from .agents/skills/manifest.yml) -->
## Skills

This repo's skills are listed in `.agents/skills/manifest.yml`; agy and Gemini load them from `.agents/skills/`. Shared skills come from `dmic7995/ai-skills-library` and are installed by its `sync-to-mac.sh`.

**This repo's skills.** Use the one whose job matches; each says what it is not for.

- `breve-daily-assemble` _(not written yet)_: Sync daily inputs, assemble Breve HTML/PDF (sync_daily_inputs.py, render_pdf.mjs), and link Energy Desk briefs. Do not use for deep equity memos or email scanning.
- `breve-theme-verify` _(not written yet)_: Fix Breve Marian Nocturne layout, table price alignment, iPad density, or run axe checks on index.html. Do not use for Cursus UI, gathering news, or Energy Desk data.

**Shared skills named for this repo:** `axe-accessibility`, `newsletter-review`.

**Order for website and drawing work:**
1. This repo's own skill comes first when its job matches, and the repo's `DESIGN.md` (if any) overrides every skill on palette, fonts and tone.
2. For anything it doesn't cover, run `skill-router`, which picks one shared design or drawing skill (for example `impeccable`, `anatomy`, `seecode`) to work under the local skill.
3. Finish page changes with `axe-accessibility`.

**UI, motion and interaction options:** use `ui-motion-catalog` only when Daniel asks or a pattern clearly fits. When two or more options fit, show its menu (saved config in `.agents/ui-motion.yml` if any, suggested preset, fitting IDs) and wait for his pick before coding.

**Limit:** load at most 4 skills in one session.

_After writing a skill or editing the manifest, regenerate this section and the Claude Code entries with `python3 ~/ai-skills-library/tools/wire_repo_skills.py .` from the repo root._

<!-- skills:end -->
