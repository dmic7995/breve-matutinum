#!/usr/bin/env python3
"""Sync fresh Tabula/energy-desk exports into Breve Matutinum's daily folder
and refresh stale digests in inbox_letters.json from its rolling 7-day facts."""
import json
import sys
import os
import shutil
from collections import defaultdict
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

HOME = Path.home()
ENERGY_DESK = HOME / "energy-desk"
BREVE = HOME / "breve-matutinum"


def load_json(path: Path, default):
    if path.exists():
        try:
            return json.loads(path.read_text(encoding="utf-8"))
        except Exception:
            pass
    return default


def refresh_inbox_digests(inbox_path: Path, today: str) -> None:
    if not inbox_path.exists():
        return
    data = load_json(inbox_path, None)
    if not isinstance(data, dict):
        return
    facts = data.get("facts") or data.get("facts_since_last_brief") or []
    if not isinstance(facts, list) or not facts:
        return
    by_topic = defaultdict(list)
    for item in facts:
        if not isinstance(item, dict):
            continue
        topics = item.get("topics") or ["general"]
        for t in topics:
            by_topic[str(t).strip().lower() or "general"].append(item)

    digests = {}
    for topic, rows in sorted(by_topic.items()):
        tickers = sorted({tk for r in rows for tk in (r.get("tickers") or []) if tk})
        senders = sorted({r.get("src", "") for r in rows if r.get("src")})
        bullets = [
            f"{r.get('date', '')} — {r.get('src', '')}: {r.get('text', '')}".strip()
            for r in rows[:12]
        ]
        digests[topic] = {
            "updated": today,
            "count": len(rows),
            "tickers": tickers,
            "senders": senders,
            "bullets": bullets,
        }
    data["digests"] = digests
    data["digests_refreshed_at"] = today
    inbox_path.write_text(json.dumps(data, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Refreshed {len(digests)} topic digests in {inbox_path}")


def main() -> None:
    today = datetime.now(ZoneInfo("America/New_York")).strftime("%Y-%m-%d")
    daily_dir = BREVE / "data" / "daily" / today
    daily_dir.mkdir(parents=True, exist_ok=True)

    exports = ENERGY_DESK / "exports" / "breve"
    if (exports / "markets.json").exists():
        shutil.copy2(exports / "markets.json", daily_dir / "markets.json")
        print(f"Synced markets.json -> {daily_dir / 'markets.json'}")
    if (exports / "wire_since.json").exists():
        shutil.copy2(exports / "wire_since.json", daily_dir / "wire_news.json")
        print(f"Synced wire_news.json -> {daily_dir / 'wire_news.json'}")
    if (exports / "desk_stocks.json").exists():
        shutil.copy2(exports / "desk_stocks.json", daily_dir / "desk_stocks.json")
    if (exports / "fincept_corporate.json").exists():
        shutil.copy2(exports / "fincept_corporate.json", daily_dir / "fincept_corporate.json")
        print(f"Synced fincept_corporate.json -> {daily_dir / 'fincept_corporate.json'}")
    if (exports / "energy_universe.json").exists():
        shutil.copy2(exports / "energy_universe.json", daily_dir / "energy_universe.json")
        print(f"Synced energy_universe.json -> {daily_dir / 'energy_universe.json'}")

    ordo = daily_dir / "ordo.json"
    if ordo.exists():   # green, red and violet days switch the dark theme to Emerald, Ruby or Amethyst Nocturne (tools/liturgical_color.py)
        import subprocess
        subprocess.run([sys.executable, str(BREVE / "tools" / "liturgical_color.py"), str(ordo), "--write"], check=False)

    refresh_inbox_digests(daily_dir / "inbox_letters.json", today)


if __name__ == "__main__":
    main()
