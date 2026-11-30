#!/usr/bin/env python3
"""Idempotently wire tools/desk_brief_links.js into index.html."""
from __future__ import annotations

import sys
from pathlib import Path

TAG = '<script src="tools/desk_brief_links.js" defer></script>'


def main() -> None:
    target = Path(sys.argv[1] if len(sys.argv) > 1 else "index.html")
    html = target.read_text(encoding="utf-8")
    if "tools/desk_brief_links.js" in html:
        print(f"Already wired: {target}")
        return
    if "</body>" in html:
        html = html.replace("</body>", f"{TAG}\n</body>", 1)
    else:
        html += f"\n{TAG}\n"
    target.write_text(html, encoding="utf-8")
    print(f"Injected desk_brief_links.js into {target}")


if __name__ == "__main__":
    main()
