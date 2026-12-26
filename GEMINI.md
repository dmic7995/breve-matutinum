# Gemini Assembly Instructions (`dmic7995/breve-matutinum`)

> **Audience:** Gemini (via GitHub MCP Server in web/iPad chat, or locally via Antigravity CLI `agy`).  
> **Role:** Assemble the daily **Breve Matutinum** web page, archive, and Fluxus feed from Claude's `data/daily/YYYY-MM-DD/*.json` snapshots plus live repository state from `dmic7995/Cursus`, `dmic7995/energy-desk`, and `dmic7995/Token-Analytics`.

---

## 1. Pre-Flight Check

1. Determine today's date in `America/New_York` (`YYYY-MM-DD`).
2. Read `data/daily/YYYY-MM-DD/ready.json` from `dmic7995/breve-matutinum`.
   - If `ready.json` is missing, report that Claude's 7:15 AM ET gather has not landed yet and stop without overwriting `index.html`.
3. Read all 8 JSON snapshots listed in `ready.json`, plus:
   - `dmic7995/Cursus` (`data/logica/lib.json`, `data/natural/lib.json`, or latest status summary) for **Tabula Laborum** progress.
   - `dmic7995/energy-desk` (`exports/breve/desk_stocks.json`) → sync to `data/energy_desk_index.json`.
   - `dmic7995/Token-Analytics` (`data/summary.json`) for optional AI usage telemetry in **Tabula Laborum** / **Hebdomada**.
   - `DESIGN.md`, `templates/mensura.css`, `templates/pager.js`, `tools/fluxus.txt` (if present), and `data/archive/index.json`.

---

## 2. Editorial & House Style Rules (Strict)

- **Mensura Visual Template & `DESIGN.md`:** Use `templates/mensura.css`, `templates/pager.js`, and `DESIGN.md` verbatim (`#F7F0DE` cream paper, `#22190F` ink, `#A11A1E` crimson, double frame with corner diamonds, `UnifrakturMaguntia` masthead/drop cap, `IM FELL English SC` labels, `EB Garamond` body, booktabs tables, `.optio` boxes, closing `✠`).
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

**Liturgical colour:** when `data/daily/YYYY-MM-DD/ordo.json` has `"liturgical_color"` set to `"green"`, `"red"` or `"violet"` (written by `tools/liturgical_color.py` during the sync from the Ordo's first column, pre-1955 rubrics), add `data-season="<that colour>"` to `<main>`. The screen theme script then shows Emerald Nocturne (green), Ruby Nocturne (red: martyrs, apostles, Pentecost, the Holy Cross) or Amethyst Nocturne (violet: Advent, Lent, Ember Days, vigils) in place of Marian Nocturne in dark mode. When it is null (white days, the Triduum), add nothing. Mensura and the PDF don't change. Never set it by hand.

**Energy Universe (optional, `data/daily/YYYY-MM-DD/energy_universe.json`, synced from `dmic7995/energy-desk/exports/breve/energy_universe.json`):** one short block inside the markets tab, after the stock tables, titled *Universitas Energiae* with the subtitle "Listed energy companies, as of <as_of>". Show:
- one line of sector medians (1-month and 12-month return, 60-day volatility, beta to oil), with each sector's `n`;
- up to 3 names each from `leaders_1m` and `laggards_1m`;
- up to 3 from `unusual_volatility`, `most_oil_sensitive` and `farthest_below_52w_high`;
- the Coverage names' 1-month return and beta to oil, from `coverage`, skipping any whose values are empty.

How to write it:
- Every value comes from the file. Show returns as signed percentages with the `--data-up`/`--data-down` tokens, and betas to two decimals.
- Put the file's `note` in small type under the block.
- No buy/sell wording; describe position only ("furthest below its 52-week high").
- If the file is missing, or `as_of` is more than 4 days before today, leave the block out rather than showing stale figures.

## 3. Output Files to Commit (`main`)

In a single `push_files` commit (`chore(brief): assemble Breve Matutinum YYYY-MM-DD`):

1. `index.html` — Complete self-contained tabbed Mensura page with `<main data-date="YYYY-MM-DD" ...>`.
2. `data/archive/YYYY-MM-DD.html` — Identical archive copy of today's `index.html`.
3. `data/archive/index.json` — Updated with today's row (`{date, feast, gold, wti, silver, spx, us10y, href: "data/archive/YYYY-MM-DD.html"}`), newest first.
4. `data/feed.json` — Merged 7-day Fluxus feed following the `cursus-morning-brief` schema (`{built, from, to, sources, rules, items}`).
5. `data/energy_desk_index.json` — Synced from `dmic7995/energy-desk/exports/breve/desk_stocks.json`.

Pushing `index.html` automatically triggers `.github/workflows/build-pdf.yml` to compile `Breve Matutinum.pdf` and `.github/workflows/pages.yml` to inject the screen-only runtime scripts (`breve_comfort_theme.js`, `domus_vivify.js`, `desk_links.js`, `breve_ui_augment.js`).

<!-- skills:start -->
## Skills

This repo's skills are listed in `.agents/skills/manifest.yml`; agy and Gemini load shared skills from `~/ai-skills-library` (synced to `~/.gemini/skills` / `~/.agents/skills`).

**Order for every request except quick questions:**
0. Resolve the 3-layer Matryoshka packet first (see `~/ai-skills-library/AGENTS.md`): `python3 ~/ai-skills-library/tools/resolve_chain.py --repo . --model gemini --task "<task>"`. It logs the route for the probe, so do it even when you expect no skill to fit. Skip it for quick questions. Say in one line which skill you use; if none fits, run `python3 ~/ai-skills-library/tools/route_log.py used <route id> none`. If the library isn't on this machine, say so and carry on.
1. This repo's own skill comes first when its job matches (`breve-daily-assemble` or `breve-theme-verify`), and the repo's `DESIGN.md` overrides every skill on palette, fonts, tone, and PDF invariants.
2. For anything it doesn't cover, run `skill-router` (or `directives/00-ROUTER.md` in `ai-skills-library` for non-web tasks), which picks one shared skill (`impeccable`, `apple-design`, `newsletter-review`, etc.) to work under the local skill.
3. Finish page changes with `axe-accessibility`.

**UI, motion and interaction options:** use `ui-motion-catalog` only when Daniel asks or a pattern clearly fits. When two or more options fit, show its menu (saved config in `.agents/ui-motion.yml`, suggested preset, fitting IDs) and wait for his pick before coding.

**Limit:** load at most 4 skills in one session.

_After writing a skill or editing the manifest, regenerate this section and the Claude Code entries with `python3 ~/ai-skills-library/tools/wire_repo_skills.py .` from the repo root._
<!-- skills:end -->
