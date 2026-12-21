# CLAUDE.md — breve-matutinum

Claude's standing instructions for this repo are in `CLAUDE_INSTRUCTIONS_BREVE_MATUTINUM.md`; read it before any brief work.

<!-- skills:start (generated from .agents/skills/manifest.yml) -->
## Skills

This repo's skills are listed in `.agents/skills/manifest.yml`; Claude Code loads them from `.claude/skills/`, which points at `.agents/skills/`. Shared skills come from `dmic7995/ai-skills-library` and are installed by its `sync-to-mac.sh`.

**This repo's skills.** Use the one whose job matches; each says what it is not for.

- `breve-daily-assemble` _(not written yet)_: Sync daily inputs, assemble Breve HTML/PDF (sync_daily_inputs.py, render_pdf.mjs), and link Energy Desk briefs. Do not use for deep equity memos or email scanning.
- `breve-theme-verify` _(not written yet)_: Fix Breve Marian Nocturne layout, table price alignment, iPad density, or run axe checks on index.html. Do not use for Cursus UI, gathering news, or Energy Desk data.

**Shared skills named for this repo:** `axe-accessibility`, `newsletter-review`.

**Order for website and drawing work:**
1. This repo's own skill comes first when its job matches, and the repo's `DESIGN.md` (if any) overrides every skill on palette, fonts and tone.
2. For anything it doesn't cover, run `skill-router`, which picks one shared design or drawing skill (for example `impeccable`, `anatomy`, `seecode`) to work under the local skill.
3. Finish page changes with `axe-accessibility`.

**UI, motion and interaction options:** use `ui-motion-catalog` only when Daniel asks or a pattern clearly fits. When two or more options fit, show its menu (saved config in `.agents/ui-motion.yml` if any, suggested preset, fitting IDs) and wait for his pick before coding.

**Limit:** load at most 4 skills in one session.

_After writing a skill or editing the manifest, regenerate this section and the Claude Code entries with `python3 ~/ai-skills-library/tools/wire_repo_skills.py .` from the repo root._

<!-- skills:end -->
