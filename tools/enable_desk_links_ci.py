#!/usr/bin/env python3
"""One-time Mac activation script for automatic Energy Desk brief linking in CI.

1. Moves workflows/link-energy-desk.yml -> .github/workflows/link-energy-desk.yml
2. Adds an idempotent `add_desk_links.py` step to .github/workflows/pages.yml
   right before `actions/upload-pages-artifact` so GitHub Pages always deploys
   with the Energy Desk bridge active on the first push (no GITHUB_TOKEN race).
3. Patches index.html and all data/archive/*.html immediately.
"""
from __future__ import annotations

import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def activate_workflow() -> None:
    src = ROOT / "workflows" / "link-energy-desk.yml"
    dst_dir = ROOT / ".github" / "workflows"
    dst = dst_dir / "link-energy-desk.yml"
    dst_dir.mkdir(parents=True, exist_ok=True)
    if src.exists():
        shutil.move(str(src), str(dst))
        print(f"moved: {src.relative_to(ROOT)} -> {dst.relative_to(ROOT)}")
        try:
            (ROOT / "workflows").rmdir()
        except OSError:
            pass
    elif dst.exists():
        print(f"already active: {dst.relative_to(ROOT)}")
    else:
        print("warn: workflows/link-energy-desk.yml not found")


def patch_pages_workflow() -> None:
    pages = ROOT / ".github" / "workflows" / "pages.yml"
    if not pages.exists():
        print("skip: .github/workflows/pages.yml not found")
        return

    text = pages.read_text(encoding="utf-8")
    if "add_desk_links.py" in text:
        print("already patched: .github/workflows/pages.yml")
        return

    lines = text.splitlines(keepends=True)
    insert_idx = None
    step_indent = "      "

    for i, line in enumerate(lines):
        if "upload-pages-artifact" in line:
            # Walk back to the `- name:` or `- uses:` line of this step
            j = i
            while j >= 0 and not lines[j].lstrip().startswith("- "):
                j -= 1
            insert_idx = j if j >= 0 else i
            step_indent = lines[insert_idx][: len(lines[insert_idx]) - len(lines[insert_idx].lstrip())]
            break

    if insert_idx is None:
        print("warn: could not find upload-pages-artifact in pages.yml; skipping pages.yml patch")
        return

    inner = step_indent + "  "
    snippet = (
        f"{step_indent}- name: Inject Energy Desk brief bridge\n"
        f"{inner}run: |\n"
        f"{inner}  shopt -s nullglob\n"
        f"{inner}  python3 tools/add_desk_links.py index.html data/archive/*.html\n"
    )
    lines.insert(insert_idx, snippet)
    pages.write_text("".join(lines), encoding="utf-8")
    print("patched: .github/workflows/pages.yml")


def patch_html_files() -> None:
    targets = [str(ROOT / "index.html")] + sorted(str(p) for p in (ROOT / "data" / "archive").glob("*.html"))
    subprocess.run([sys.executable, str(ROOT / "tools" / "add_desk_links.py"), *targets], check=True)


def main() -> None:
    activate_workflow()
    patch_pages_workflow()
    patch_html_files()


if __name__ == "__main__":
    main()
