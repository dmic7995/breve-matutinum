# Breve Matutinum — Dual-Model Architecture & Activation Guide

## 1. Daily Morning Timeline (`America/New_York`)

```text
07:15 AM ET ──▶ [Claude Timed Ping #1: Gather]
                • Reads Ordo, Horarium, Examina, Labores Sabbati
                • Pulls Memoria Litterarum (Proton Mail), Reuters/S&P/McKinsey/Banks/Analysts
                • Updates Tabula Mercatuum & task run history
                • Commits data/daily/YYYY-MM-DD/*.json + ready.json to GitHub
                • Sends iPad push notification ("Breve Matutinum data ready")

07:41 AM ET ──▶ [Calendar Trigger (.ics) OR Mac launchd + agy]
                • Path A (Unattended Mac): launchd runs `agy` in ~/breve-matutinum
                • Path B (iPad One-Tap): Calendar alert prompts a 1-line Gemini MCP command
                • Gemini reads ready.json + Cursus + Token-Analytics
                • Gemini commits index.html, data/archive/YYYY-MM-DD.html, index.json, feed.json

07:43 AM ET ──▶ [GitHub Actions: build-pdf.yml]
                • Triggered automatically on push to index.html
                • Installs Mensura fonts (UnifrakturMaguntia, IM FELL SC, EB Garamond)
                • Runs Playwright Chromium against index.html?paged=1
                • Outputs US Letter Breve Matutinum.pdf (8.5in × 11in)

07:55 AM ET ──▶ [Claude Timed Ping #2: Watchdog & Fallback]
                • Checks index.html data-date on main
                • If Gemini already assembled -> sends iPad push ("Your morning brief is ready.")
                • If Gemini has not run yet -> Claude runs fallback assembly so 8:00 AM never misses
```

---

## 2. Activation Paths for Gemini Assembly (07:41 AM ET)

### Path A: Calendar Trigger (iPad & Mac — Zero Daemon Setup)
1. Import `calendar/breve-matutinum-daily-trigger.ics` into Apple Calendar or Google Calendar.
2. At **7:41 AM ET**, your iPad/Mac alerts you.
3. Open Gemini (with **GitHub MCP Server** enabled) and paste:
   > `@GitHub MCP Server Assemble today's Breve Matutinum in dmic7995/breve-matutinum following GEMINI.md.`

### Path B: Fully Unattended on Mac (`launchd` + Antigravity CLI `agy`)
If your Mac is awake at 7:41 AM ET, a `launchd` plist (`~/Library/LaunchAgents/com.dmic7995.breve-matutinum.plist`) can run:
```bash
cd ~/breve-matutinum && git pull origin main && \
agy -p "Follow GEMINI.md. Assemble today's Breve Matutinum from data/daily/ and push to origin main."
```
If your Mac is asleep, **Claude's 7:55 AM ET Watchdog** automatically catches the gap and builds the brief before 8:00 AM.

---

## 3. Private iPad Viewing (Cloudflare Pages + Access)

Because `dmic7995/breve-matutinum` contains private emails, schedules, and seminary notes, **keep the repository private**:
1. Connect `dmic7995/breve-matutinum` to **Cloudflare Pages** (free tier; build command: none, output directory: `/`).
2. Protect the `*.pages.dev` URL with **Cloudflare Zero Trust → Access** (free tier, allow only Daniel's email via one-time PIN).
3. Bookmark the protected URL on your iPad Home Screen—every commit from Gemini or Claude redeploys automatically in ~20 seconds.
