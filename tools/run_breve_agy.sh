#!/usr/bin/env bash
set -euo pipefail

export PATH="/Users/danielmichael/.local/bin:/Library/Frameworks/Python.framework/Versions/3.14/bin:/usr/local/bin:/usr/bin:/bin"
PYTHON="/Library/Frameworks/Python.framework/Versions/3.14/bin/python3.14"
AGY="/Users/danielmichael/.local/bin/agy"
NOTIFY="$HOME/breve-matutinum/tools/notify_ipad.py"
LOG_DIR="$HOME/.breve-matutinum"
mkdir -p "$LOG_DIR"

TODAY="$(TZ=America/New_York date +%Y-%m-%d)"
WEB_URL="https://dmic7995.github.io/breve-matutinum/"
PDF_URL="https://github.com/dmic7995/breve-matutinum/blob/main/pdf/$TODAY.pdf"

on_error() {
  local line="$1"
  "$PYTHON" "$NOTIFY" \
    --title "Breve Matutinum $TODAY FAILED" \
    --message "Automated 08:10 AM agy run stopped at line $line. Check ~/.breve-matutinum/morning.log or trigger fallback." \
    --url "$WEB_URL" \
    --priority high \
    --tags warning || true
}
trap 'on_error $LINENO' ERR

echo "=== Breve Matutinum agy run: $TODAY ($(date)) ==="

git -C "$HOME/energy-desk" pull --ff-only || true
git -C "$HOME/breve-matutinum" pull --ff-only || true
git -C "$HOME/Cursus" pull --ff-only || true
git -C "$HOME/memoria-litterarum" pull --ff-only || true

# Pull fresh Fincept corporate fundamentals & news locally before syncing exports
if [ -x "$HOME/energy-desk/.venv/bin/python" ]; then
  (cd "$HOME/energy-desk" && "$HOME/energy-desk/.venv/bin/python" pipeline/fincept_tabula_sync.py && "$HOME/energy-desk/.venv/bin/python" pipeline/export_breve.py) || true
fi

"$PYTHON" "$HOME/breve-matutinum/tools/sync_daily_inputs.py"

INBOX_STATUS="missing"
[ -f "$HOME/breve-matutinum/data/daily/$TODAY/inbox_letters.json" ] && INBOX_STATUS="fresh"
MKTS_STATUS="missing"
[ -f "$HOME/breve-matutinum/data/daily/$TODAY/markets.json" ] && MKTS_STATUS="fresh"

PROMPT="You are running the automated 08:10 AM ET Breve Matutinum assembly for $TODAY in /Users/danielmichael/breve-matutinum.
1. Read GEMINI.md and all available JSON files in data/daily/$TODAY/ (especially inbox_letters.json from Memoria, markets.json, wire_news.json, desk_stocks.json from energy-desk, plus Cursus status from /Users/danielmichael/Cursus and Token-Analytics summary from /Users/danielmichael/Token-Analytics/data/summary.json).
2. If any optional snapshot (e.g., calendar.json or saint_mass.json) is missing for $TODAY, do NOT stop—note it calmly in one line and assemble every available section (especially Domus, Mercatus/Tabula, Nuntii/Memoria letters, Fluxus, Tabula Laborum, Optiones, Archivum).
3. Update index.html, data/archive/$TODAY.html, data/archive/index.json, and data/feed.json. Never commit email addresses, passwords, tokens, or Proton message IDs. Follow section 3a: own words, cite every claim, charts as 'view chart' links only.
4. Commit once with message 'chore(brief): assemble Breve Matutinum $TODAY' and push to origin main so GitHub Pages and build-pdf.yml deploy automatically."

cd "$HOME/breve-matutinum"
AGY_OUT="$(mktemp)"
trap 'rm -f "$AGY_OUT"; on_error $LINENO' ERR
"$AGY" -p "$PROMPT" \
  --model gemini-4-neon-high \
  --dangerously-skip-permissions \
  2>&1 | tee "$AGY_OUT"
if grep -qiE "no output produced|auto-denied" "$AGY_OUT"; then
  rm -f "$AGY_OUT"
  echo "ERROR: agy headless run reported denied/empty output." >&2
  exit 1
fi
rm -f "$AGY_OUT"

# Private copy with charts inline (never committed)
"$PYTHON" "$HOME/memoria-litterarum/tools/build_private_brief.py" --date "$TODAY" || true

"$PYTHON" "$NOTIFY" \
  --title "Breve Matutinum $TODAY Ready" \
  --message "Assembled via agy (Memoria inbox: $INBOX_STATUS, Tabula markets: $MKTS_STATUS). PDF builds in ~3 min." \
  --url "$WEB_URL" \
  --pdf-url "$PDF_URL" \
  --priority default \
  --tags newspaper || true

echo "=== Completed Breve Matutinum agy run: $TODAY ($(date)) ==="
