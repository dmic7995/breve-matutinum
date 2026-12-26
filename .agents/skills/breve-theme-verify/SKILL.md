---
name: breve-theme-verify
description: Maintain Breve Mensura/Marian Nocturne themes, table price alignment, iPad comfort, screen-only motion, and axe WCAG 2.1 AA checks. Do not use for Cursus UI or Energy Desk data.
---

# Breve Theme & UI Verify

Local Layer-1 skill for frontend craft, theming, accessibility, and screen-only augmentation of `dmic7995/breve-matutinum`.

## Authority & Scope
- `DESIGN.md` is binding on palette (Mensura parchment/crimson + Marian Nocturne sanctuary-navy/gold/azure, and its seasonal variants Emerald, Ruby and Amethyst on green, red and violet days), typography (`UnifrakturMaguntia`, `IM FELL English SC`, `EB Garamond`), surface modes (**Read** + **Operate**), and Apple HIG Liquid Glass boundaries.
- `.agents/ui-motion.yml` governs all screen-only motion and interaction patterns (`U1, U3, T1, T2, T4, T5, M6, L1, L3, E1, E2, D1–D3`). Never enable excluded IDs (`M1–M5`, `P2–P5`, `D5`).
- All screen scripts (`tools/breve_comfort_theme.js`, `tools/domus_vivify.js`, `tools/desk_links.js`, `tools/breve_ui_augment.js`) must abort immediately on `?paged=1` and hide all floating chrome in `@media print`.

## Verification Checklist
1. **Price Tables:** Strict `tabular-nums lining-nums`, `vertical-align: top` on body cells, right-aligned numeric headers and cells, harmonized column widths across sibling market/stock tables, horizontal scroll wrapper on narrow viewports.
2. **iPad & Desktop Ergonomics:** Generous EB Garamond screen scale, floating dock tucked cleanly inside the crimson/gold double-rule frame, `≥44×44px` touch targets on coarse pointers, `env(safe-area-inset-*)` clearance.
3. **Liquid Glass & Motion:** Translucent blur strictly on floating controls/modals/palettes (never over prose), full `@media (prefers-reduced-transparency: reduce)` and `@media (prefers-reduced-motion: reduce)` fallbacks.
4. **WCAG 2.1 AA (`axe-accessibility`):** Verify `≥4.5:1` contrast in Mensura, Nocturne and each seasonal Nocturne (test pages with `<main data-season="green|red|violet">`), skip-to-content link, focus trapping + focus restoration in modals/`⌘K` palette, visible `:focus-visible` outlines, and `aria-live="polite"` status announcements.
5. **Cache-Busting:** Bump `CACHE_VER` in `tools/add_desk_links.py` whenever any runtime JS changes so iPad Safari loads fresh assets immediately.
