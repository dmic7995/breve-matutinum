# Link Between `breve-matutinum` and `energy-desk`

This integration connects **`dmic7995/breve-matutinum`** with **`dmic7995/energy-desk`** so any stock mentioned in the morning brief or news feed can be retrieved directly from the desk and incorporated into the feed and brief pipeline:

1. **Viewer Retrieval Option (`tools/breve_energy_desk_bridge.js`):**
   - Automatically scans news items, wire/Fluxus entries, and letter sections for tickers present on the Energy Desk (`dmic7995/energy-desk`).
   - Attaches a **`Retrieve <TK> News & Brief`** button (hidden automatically when printing or rendering `?paged=1` PDFs) that opens a Mensura-styled retrieval drawer with:
     - Direct link to prepared brief PDFs / write-ups on `dmic7995/energy-desk`,
     - Pre-filled `brief-request.yml` issue link to include the news in the ticker's brief,
     - Direct Tabula Mercatuum chart link, and
     - One-click copyable retrieval prompt referencing both `dmic7995/energy-desk` and `dmic7995/breve-matutinum`.
2. **Feed & Brief Inclusion (`energy-desk` `W5`, `W8`, `W12`):**
   - `energy-desk` exports `exports/breve/desk_stocks.json`, `exports/breve/markets.json`, and `exports/breve/wire_since.json` so stock news stays aligned across the news feed, daily brief assembly, and ticker brief generation.
