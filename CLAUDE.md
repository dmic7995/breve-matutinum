# Claude Instructions — `dmic7995/breve-matutinum`

For full daily gathering, migration, and timed-ping operational instructions, read **`CLAUDE_INSTRUCTIONS_BREVE_MATUTINUM.md`**.
For house style, color tokens, surface modes, Liquid Glass rules, and accessibility standards, read **`DESIGN.md`**.

<!-- skills:start -->
## Skills

This repo's skills are listed in `.agents/skills/manifest.yml`; Claude Code loads shared skills from `~/ai-skills-library` (synced to `~/.claude/skills` / `~/.agents/skills`).

**Order for every request except quick questions:**
0. Resolve the 3-layer Matryoshka packet first (see `~/ai-skills-library/AGENTS.md`): `python3 ~/ai-skills-library/tools/resolve_chain.py --repo . --model claude --task "<task>"`. It logs the route for the probe, so do it even when you expect no skill to fit. Skip it for quick questions. Say in one line which skill you use; if none fits, run `python3 ~/ai-skills-library/tools/route_log.py used <route id> none`. If the library isn't on this machine, say so and carry on.
1. This repo's own skill comes first when its job matches (`breve-daily-assemble` or `breve-theme-verify`), and the repo's `DESIGN.md` overrides every skill on palette, fonts, tone, and PDF invariants.
2. For anything it doesn't cover, run `skill-router` (or `directives/00-ROUTER.md` in `ai-skills-library` for non-web tasks), which picks one shared skill (`impeccable`, `apple-design`, `newsletter-review`, etc.) to work under the local skill.
3. Finish page changes with `axe-accessibility`.

**UI, motion and interaction options:** use `ui-motion-catalog` only when Daniel asks or a pattern clearly fits. When two or more options fit, show its menu (saved config in `.agents/ui-motion.yml`, suggested preset, fitting IDs) and wait for his pick before coding.

**Limit:** load at most 4 skills in one session.

_After writing a skill or editing the manifest, regenerate this section and the Claude Code entries with `python3 ~/ai-skills-library/tools/wire_repo_skills.py .` from the repo root._
<!-- skills:end -->
