#!/usr/bin/env python3
"""Inject the Energy Desk bridge and Comfort/Marian Nocturne theme scripts into Breve Matutinum HTML pages.

Idempotent: safe to run after every Gemini or Claude assembly run.
Usage:
    python3 tools/add_desk_links.py index.html
    python3 tools/add_desk_links.py data/archive/2026-11-30.html
"""
from __future__ import annotations

import sys
from pathlib import Path

SCRIPTS = [
    'tools/breve_comfort_theme.js',
    'tools/desk_links.js',
]


def patch_html(path: Path) -> bool:
    text = path.read_text(encoding='utf-8')
    prefix = '../../' if 'data/archive/' in path.as_posix() else ''
    tags = []

    for script in SCRIPTS:
        if script not in text:
            tags.append(f'<script src="{prefix}{script}" defer></script>\n')

    if not tags:
        return False

    block = ''.join(tags)
    if '</body>' in text:
        updated = text.replace('</body>', f'{block}</body>', 1)
    else:
        updated = text + '\n' + block

    path.write_text(updated, encoding='utf-8')
    return True


def main() -> None:
    targets = [Path(arg) for arg in sys.argv[1:]] or [Path('index.html')]
    for t in targets:
        if not t.exists():
            print(f'skip (not found): {t}')
            continue
        changed = patch_html(t)
        print(f'{"patched" if changed else "already linked"}: {t}')


if __name__ == '__main__':
    main()
