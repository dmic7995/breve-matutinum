#!/usr/bin/env python3
"""Inject the Breve Matutinum screen-only runtime scripts into HTML pages.

Scripts injected (in deterministic order):
  1. tools/breve_comfort_theme.js — Price alignment, adaptive device comfort, Marian Nocturne theme
  2. tools/domus_vivify.js        — Domus front-page Conspectus strip, woven intro & dispatches
  3. tools/desk_links.js          — Energy Desk news-to-brief bridge
  4. tools/breve_ui_augment.js    — Hierarchical skills augmentation (Cmd+K palette, Liquid Glass,
                                    U1/U3/T1/T2/T4/D3 motion & WCAG 2.1 AA accessibility floor)
  5. tools/breve_micro_craft.js   — Microscopic aesthetic & interaction craft (sliding tab glider,
                                    3-state table sorting, scroll shadows, optical typography, colophon)

Idempotent: safe to run after every Gemini or Claude assembly run.
Updates cache-buster query string so iPad/Safari always fetches the newest scripts.
Usage:
    python3 tools/add_desk_links.py index.html
    python3 tools/add_desk_links.py data/archive/2026-12-21.html
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

CACHE_VER = '20261221b'
SCRIPTS = [
    'tools/breve_comfort_theme.js',
    'tools/domus_vivify.js',
    'tools/desk_links.js',
    'tools/breve_ui_augment.js',
    'tools/breve_micro_craft.js',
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
