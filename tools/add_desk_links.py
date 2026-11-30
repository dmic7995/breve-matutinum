#!/usr/bin/env python3
"""Inject the Energy Desk bridge, Domus front-page vivifier, and Comfort/Marian Nocturne theme scripts.

Idempotent: safe to run after every Gemini or Claude assembly run.
Updates cache-buster query string so iPad/Safari always fetches the newest scripts.
Usage:
    python3 tools/add_desk_links.py index.html
    python3 tools/add_desk_links.py data/archive/2026-11-30.html
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

CACHE_VER = '20261130g'
SCRIPTS = [
    'tools/breve_comfort_theme.js',
    'tools/domus_vivify.js',
    'tools/desk_links.js',
]


def patch_html(path: Path) -> bool:
    text = path.read_text(encoding='utf-8')
    prefix = '../../' if 'data/archive/' in path.as_posix() else ''
    updated = text
    changed = False

    for script in SCRIPTS:
        pattern = re.compile(
            r'<script\s+src="[^"]*' + re.escape(script) + r'(?:\?[^"]*)?"[^>]*></script>\s*'
        )
        new_tag = f'<script src="{prefix}{script}?v={CACHE_VER}" defer></script>\n'
        if pattern.search(updated):
            replaced = pattern.sub(new_tag, updated, count=1)
            if replaced != updated:
                updated = replaced
                changed = True
        else:
            if '</body>' in updated:
                updated = updated.replace('</body>', f'{new_tag}</body>', 1)
            else:
                updated = updated + '\n' + new_tag
            changed = True

    if changed:
        path.write_text(updated, encoding='utf-8')
    return changed


def main() -> None:
    targets = [Path(arg) for arg in sys.argv[1:]] or [Path('index.html')]
    for t in targets:
        if not t.exists():
            print(f'skip (not found): {t}')
            continue
        changed = patch_html(t)
        print(f'{"patched" if changed else "up to date"}: {t}')


if __name__ == '__main__':
    main()
