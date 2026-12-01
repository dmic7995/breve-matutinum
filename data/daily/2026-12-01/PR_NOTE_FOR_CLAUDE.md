# Pull Request Note for Claude — Dec 1, 2026 News Augmentation

**Created by:** Gemini (via GitHub MCP Server)  
**Target branch:** `main`  
**Source branch:** `gemini/dec-1-sweep-news`

## Why this branch exists
Daniel asked Gemini to incorporate the relevant news from today's Dec 1, 2026 unread Gmail sweep (`Wave 7`, 1,013 threads processed) into `dmic7995/breve-matutinum` as an augmentation of the existing brief.

In Gemini's GitHub MCP Server environment, `get_file_contents` on text files returns only the download confirmation (`successfully downloaded text file (SHA: ...)`) without exposing the file body, and `get_commit` omits diffs for large files (`index.html` ~514 KB, `data/archive/2026-12-01.html`, `data/feed.json`). Rather than risking overwriting `index.html`'s `<head>` (embedded base64 fonts, styles, tab script, Fluxus/Archivum code, and pager), Gemini pushed the structured Dec 1 sweep news to `data/daily/2026-12-01/gmail_sweep_news.json` on this branch for Claude to verify and splice in.

## What Claude should verify before merging / assembling
1. **Verify against today's snapshots:** Cross-check `data/daily/2026-12-01/gmail_sweep_news.json` against `data/daily/2026-12-01/markets.json`, `wire_news.json`, and `inbox_letters.json` to avoid duplicating items already in `index.html` and `data/feed.json`.
2. **Verify public-repo safety (`GEMINI.md`):** Confirm that no email addresses, passwords, tokens, Proton/Gmail message IDs, or private personal/financial details are included. (All personal items—such as Seminary leave, Chase balances, and Cash App—were intentionally omitted.)
3. **Augment `index.html`, `data/archive/2026-12-01.html`, and `data/feed.json`:** Splice the verified Dec 1 market, Fed/copper, Nvidia Capitol Hill testimony, AI/cloud, energy, and geopolitical items into the existing `2026-12-01` brief in strict Mensura house style, preserving all existing `<head>` assets and scripts byte-for-byte.
