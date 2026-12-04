#!/usr/bin/env bash
set -euo pipefail

export PATH="/Users/danielmichael/.local/bin:/Library/Frameworks/Python.framework/Versions/3.14/bin:/usr/local/bin:/usr/bin:/bin"
PYTHON="/Library/Frameworks/Python.framework/Versions/3.14/bin/python3.14"
AGY="/Users/danielmichael/.local/bin/agy"
LOG_DIR="$HOME/.breve-matutinum"
mkdir -p "$LOG_DIR"

TODAY="$(TZ=America/New_York date +%Y-%m-%d)"
echo "=== Breve Matutinum agy run: $TODAY ($(date)) ==="

git -C "$HOME/energy-desk" pull --ff-only || true
git -C "$HOME/breve-matutinum" pull --ff-only || true
git -C "$HOME/Cursus" pull --ff-only || true

"$PYTHON" "$HOME/breve-matutinum/tools/sync_daily_inputs.py"

PROMPT="You are running the automated 08:10 AM ET Breve Matutinum assembly for $TODAY in /Users/danielmichael/breve-matutinum.
1. Read GEMINI.md and all available JSON files in data/daily/$TODAY/ (especially inbox_letters.json from Memoria, markets.json, wire_news.json, desk_stocks.json from energy-desk, plus Cursus status from /Users/danielmichael/Cursus and Token-Analytics summary from /Users/danielmichael/Token-Analytics/data/summary.json).
2. If any optional snapshot (e.g., calendar.json or saint_mass.json) is missing for $TODAY, do NOT stop—note it calmly in one line and assemble every available section (especially Domus, Mercatus/Tabula, Nuntii/Memoria letters, Fluxus, Tabula Laborum, Optiones, Archivum).
3. Update index.html, data/archive/$TODAY.html, data/archive/index.json, and data/feed.json. Never commit email addresses, passwords, tokens, or Proton message IDs.
4. Commit once with message 'chore(brief): assemble Breve Matutinum $TODAY' and push to origin main so GitHub Pages and build-pdf.yml deploy automatically."

cd "$HOME/breve-matutinum"
"$AGY" -p "$PROMPT" --model gemini-4-neon-high
echo "=== Completed Breve Matutinum agy run: $TODAY ($(date)) ==="
