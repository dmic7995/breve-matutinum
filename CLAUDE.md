# Claude Instructions — `dmic7995/breve-matutinum`

For full daily gathering, migration, and timed-ping operational instructions, read **`CLAUDE_INSTRUCTIONS_BREVE_MATUTINUM.md`**.
For house style, color tokens, surface modes, Liquid Glass rules, and accessibility standards, read **`DESIGN.md`**.

<!-- skills:start -->
## Skills

This repo's skills are listed in `.agents/skills/manifest.yml`; Claude Code loads shared skills from `~/ai-skills-library` (synced to `~/.claude/skills` / `~/.agents/skills`).

**Order for any change (pages, code, data, briefs, PRs):**
0. Resolve the 3-layer Matryoshka packet first (see `~/ai-skills-library/AGENTS.md`): `python3 ~/ai-skills-library/tools/resolve_chain.py --repo . --model claude --task "<task>"`. Say in one line which skill it picked, or that none fits. Scheduled runs skip this and follow their own instructions.
1. This repo's own skill comes first when its job matches (`breve-daily-assemble` or `breve-theme-verify`), and the repo's `DESIGN.md` overrides every skill on palette, fonts, tone, and PDF invariants.
2. For anything it doesn't cover, run `skill-router` (or `directives/00-ROUTER.md` in `ai-skills-library` for non-web tasks), which picks one shared skill (`impeccable`, `apple-design`, `newsletter-review`, etc.) to work under the local skill.
3. Finish page changes with `axe-accessibility`.

**UI, motion and interaction options:** use `ui-motion-catalog` only when Daniel asks or a pattern clearly fits. When two or more options fit, show its menu (saved config in `.agents/ui-motion.yml`, suggested preset, fitting IDs) and wait for his pick before coding.

**Limit:** load at most 4 skills in one session.

_After writing a skill or editing the manifest, regenerate this section and the Claude Code entries with `python3 ~/ai-skills-library/tools/wire_repo_skills.py .` from the repo root._
<!-- skills:end -->
