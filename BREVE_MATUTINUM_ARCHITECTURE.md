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

## 3. Viewing: GitHub Pages (since 29 Nov 2026)

Daniel chose GitHub Pages, publishing the whole repository, in place of the claude.ai artifact:
**https://dmic7995.github.io/breve-matutinum/** (today's brief; each day's PDF at `pdf/YYYY-MM-DD.pdf`; the archive at `data/archive/`).
- `.github/workflows/pages.yml` deploys on every push to `main` and after each PDF build.
- One-time setup: repository **Settings → Pages → Build and deployment → Source: GitHub Actions** (Pages on a private repository needs a paid GitHub plan).
- A Pages site is **public** on the internet even though the repository is private; Daniel accepted this on 29 Nov 2026. Never put email addresses, passwords, tokens or Proton message ids in the repo.
- The *Breve Matutinum* artifact on claude.ai is retired once the site is confirmed working.
