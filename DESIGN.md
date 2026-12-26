# Design System — `dmic7995/breve-matutinum`

> **Authority:** This file is Layer 1 of the `breve-matutinum` skills hierarchy. It overrides every shared design, UI, and motion skill (`impeccable`, `apple-design`, `ui-motion-catalog`) on palette, typography, tone, timing tokens, and print/PDF invariants.

---

## 1. Product Identity & Surface Modes

**Breve Matutinum** is Daniel's 30-second morning glance combining his seminary Ordo/Horarium/Examina, Cursus study progress, petroleum-engineering and watchlist news, Proton Mail digests (*Memoria Litterarum*), and market closes (*Tabula Mercatuum*), delivered as both a live tabbed web page and a US Letter PDF.

| Surface / Tab | Mode | Design Priority |
|---|---|---|
| **Domus**, *Missa et Sanctus Diei*, **Nuntii** (*The week in your letters*) | **Read** | Comprehension, generous EB Garamond screen sizing, calm vertical rhythm, unobstructed manuscript typography |
| **Tabula Laborum**, **Quae te exspectant**, **Examina**, **Mercatus**, **Fluxus**, **Optiones**, **Archivum** | **Operate** | Instant scanability, strict `tabular-nums lining-nums` price alignment, fast `⌘K` navigation, zero-jank tab switching |
| **PDF (`?paged=1` / `@media print`)** | **Print** | Static US Letter (`8.5in × 11in`), pure Mensura parchment, zero floating chrome, zero screen animations |

---

## 2. Color Tokens & WCAG 2.1 AA Contrast Floor

All text/background pairs must meet **WCAG 2.1 AA** (`≥4.5:1` for body/small text, `≥3.0:1` for large headings and UI boundaries).

### Mensura (Light Mode — Default & Print)

| Token | Hex | Role | Contrast on `--paper` |
|---|---|---|---|
| `--paper` | `#F7F0DE` | Warm archival parchment ground | — |
| `--surface` | `#FDFAF2` | Elevated popover / modal / card surface | — |
| `--tint` | `#F1E3CF` | Tinted *Exemplum* / dispatch / chip surface | — |
| `--ink` | `#22190F` | Primary serif ink | `14.5:1` (AAA) |
| `--soft` | `#5A4E3E` | Italic glosses, captions, secondary metadata | `7.1:1` (AAA) |
| `--grey` | `#6E6250` | Roman numerals, subtle timestamps (upgraded for AA) | `5.3:1` (AA) |
| `--hair` | `#D9CBAE` | Hairline rules, borders, dividers | UI accent |
| `--red` | `#A11A1E` | Rubricated crimson: frame, headings, initials, primary CTA | `6.3:1` (AA) |
| `--red-hover` | `#7F1418` | Crimson hover state | `8.5:1` (AAA) |
| `--up` | `#1B6E41` | Positive market delta | `5.7:1` (AA) |
| `--down` | `#A11A1E` | Negative market delta | `6.3:1` (AA) |

### Marian Nocturne (Dark Mode — Screen Only)

| Token | Hex | Role | Contrast on `--paper` |
|---|---|---|---|
| `--paper` | `#0B1528` | Deep night-sky sanctuary navy (+ `#182D52` top radial vignette) | — |
| `--surface` | `#12213D` | Elevated card / modal / popover surface | — |
| `--tint` | `#12213D` | Dispatch & chip surface | — |
| `--ink` | `#EEF4FC` | Crisp ivory body ink | `16.4:1` (AAA) |
| `--soft` | `#A8C0DC` | Secondary glosses, captions, labels | `9.6:1` (AAA) |
| `--grey` | `#8CA7C9` | Muted numerals & timestamps | `7.1:1` (AAA) |
| `--hair` | `#274470` | Hairline rules & dividers | UI accent |
| `--red` / `--gold` | `#DFB668` | Burnished gold leaf: frame, headings, initials, active tab | `9.8:1` (AAA) |
| `--azure` | `#56A8DC` | Marian sky-azure: inner frame rule, links, secondary border | `7.1:1` (AAA) |
| `--cobalt` | `#1E4E8C` | Royal cobalt: primary active button fill | — |
| `--up` | `#5FD394` | Positive market delta | `10.2:1` (AAA) |
| `--down` | `#F08277` | Negative market delta | `6.9:1` (AA) |

### Emerald Nocturne (Dark Mode on Green Days — Screen Only)

On days vested in green (Sundays and ferias after Epiphany and after Pentecost, pre-1955 rubrics; `tools/liturgical_color.py` reads the Ordo's first column and the assembler sets `<main data-season="green">`), dark mode uses Black Emerald / Velvet Jade / Electric Mint in place of Marian blue. `tools/breve_comfort_theme.js` derives it from every Nocturne rule on the page (its own and those of `domus_vivify.js`, `breve_ui_augment.js`, `breve_micro_craft.js`) by mapping the blues, so the two themes never drift apart. Gold leaf stays gold (orphreys on green vestments). Market colours keep their Nocturne values and their arrows. Mensura, print and `?paged=1` are untouched; the theme button reads "Emerald".

| Token | Hex | Replaces | Contrast |
|---|---|---|---|
| `--paper` | `#06120D` | `#0B1528` | Black Emerald ground |
| `--surface` / `--tint` | `#0C1E16` | `#12213D` | — |
| top vignette | `#12301F` | `#182D52` | — |
| `--hair` | `#1F4A36` | `#274470` | UI accent |
| `--ink` | `#EAF7F0` | `#EEF4FC` | `17.3:1` on `--paper` |
| `--soft` | `#A9CDBB` | `#A8C0DC` | `10.0:1` on `--surface` |
| `--grey` | `#8DB8A3` | `#8CA7C9` | `7.9:1` on `--surface` |
| `--azure` → Electric Mint | `#3EE6B0` | `#56A8DC` | `10.8:1` on `--surface` (links, inner rule) |
| `--cobalt` → Velvet Jade | `#1C6B4A` | `#1E4E8C` | ink on it `5.9:1` (active button fill) |
| `--gold` | `#DFB668` | unchanged | `9.1:1` on `--surface` |

### Ruby Nocturne (Dark Mode on Red Days — Screen Only)

On days vested in red (pre-1955 rubrics: martyrs, apostles and evangelists, the Holy Cross, the Precious Blood, Pentecost with its vigil and octave, the Holy Innocents on a Sunday and their octave day; `tools/liturgical_color.py`, `<main data-season="red">`), dark mode uses Matte Black / Dark Red / Neon Red, derived the same way as Emerald. Neon red is kept to links, the inner rule and the active control; market colours keep their Nocturne values and their arrows, so red never stands for a market fall here. The theme button reads "Ruby".

| Token | Hex | Replaces | Contrast |
|---|---|---|---|
| `--paper` | `#0E0B0B` | `#0B1528` | Matte Black ground |
| `--surface` / `--tint` | `#161111` | `#12213D` | — |
| top vignette | `#211717` | `#182D52` | — |
| `--hair` | `#4A1F22` | `#274470` | UI accent |
| `--ink` | `#F7EDEC` | `#EEF4FC` | `17.1:1` on `--paper` |
| `--soft` | `#D4B3B1` | `#A8C0DC` | `9.7:1` on `--surface` |
| `--grey` | `#C29A98` | `#8CA7C9` | `7.5:1` on `--surface` |
| `--azure` → Neon Red | `#FF4D5A` | `#56A8DC` | `5.8:1` on `--surface` (links, inner rule) |
| `--cobalt` → Dark Red | `#8B1A1A` | `#1E4E8C` | ink on it `8.1:1` (active button fill) |
| `--gold` | `#DFB668` | unchanged | `9.8:1` on `--surface` |

### Amethyst Nocturne (Dark Mode on Violet Days — Screen Only)

On days vested in violet (pre-1955 rubrics: Advent, Christmas Eve, Septuagesima to the Wednesday of Holy Week with Palm Sunday, Ember Days outside Pentecost, vigils other than the Epiphany, Ascension and Pentecost, the Holy Innocents on a weekday; `<main data-season="violet">`), dark mode uses Dark Purple / Royal Purple / Electric Purple. Electric purple is lightened to `#BD6BFF` so it reads at 4.99:1 on every surface, above Marian Nocturne's own minimum. The theme button reads "Amethyst".

| Token | Hex | Replaces | Contrast |
|---|---|---|---|
| `--paper` | `#0D0818` | `#0B1528` | Dark Purple ground |
| `--surface` / `--tint` | `#160D28` | `#12213D` | — |
| top vignette | `#1F1338` | `#182D52` | — |
| `--hair` | `#3A2366` | `#274470` | UI accent |
| `--ink` | `#F2EDFB` | `#EEF4FC` | `17.2:1` on `--paper` |
| `--soft` | `#C4B4E2` | `#A8C0DC` | `9.8:1` on `--surface` |
| `--grey` | `#AE9AD4` | `#8CA7C9` | `7.5:1` on `--surface` |
| `--azure` → Electric Purple | `#BD6BFF` | `#56A8DC` | `6.0:1` on `--surface` (links, inner rule) |
| `--cobalt` → Royal Purple | `#5B2A9E` | `#1E4E8C` | ink on it `8.1:1` (active button fill) |
| `--gold` | `#DFB668` | unchanged | `9.8:1` on `--surface` |

White days, Holy Thursday, Good Friday and Holy Saturday are not inferred and keep Marian Nocturne. Mensura, print and `?paged=1` are untouched in every season.

---

## 3. Typography & Scale

- **Display Masthead & Drop Cap:** `UnifrakturMaguntia` (blackletter — strictly reserved for the masthead `<h1>` and opening `.lead::first-letter` drop cap).
- **Small Caps & UI Labels:** `IM FELL English SC` (tabs, column headers, `.cap b`, `.tk`, `.optio h3`, floating controls).
- **Body & Tables:** `EB Garamond` (`oldstyle-nums` in running prose; strict `tabular-nums lining-nums` in all tables, prices, yields, and KPI metrics).
- **Screen Compensation:** Because `EB Garamond` has a compact x-height, screen defaults scale up by device (`15.8pt` iPad landscape, `14.6pt` iPad portrait, `14.8pt` desktop, `13.5pt` phone) while keeping `?paged=1` PDF at `11.5pt` on US Letter.

---

## 4. Apple HIG & Liquid Glass Contract

- **Liquid Glass Scope:** Restrict translucent blur (`backdrop-filter: saturate(180%) blur(18px)`) and specular top-edge catch strictly to the **floating functional layer**: the top-right dock (`Crucifix/Marian`, `⌘K`, `Aa`), the `Aa` Reading Comfort popover, the `⌘K` Command Palette, and the Energy Desk Brief modal. **Never** blur running prose, tables, or saint portraits.
- **Hit Targets (`E1` Fitts's Law):** `≥44×44px` on coarse touch pointers (iPad/iPhone), `≥32px` on desktop. Respect `env(safe-area-inset-*)` and tuck floating controls cleanly inside the crimson/gold double-rule frame so they never cover the corner diamonds.
- **Von Restorff (`E2`):** At most **one** high-contrast primary filled button per viewport/dialog; demote secondary actions to outline/ghost styles.
- **Reduced Transparency & Motion:** Honor `@media (prefers-reduced-transparency: reduce)` (opaque surfaces) and `@media (prefers-reduced-motion: reduce)` (instant state changes, zero animations).

---

## 5. Motion & Interaction Profile (`.agents/ui-motion.yml`)

Screen-only, vanilla CSS/JS/WAAPI, zero external frameworks, and completely disabled in `@media print` and `?paged=1`:
- **Active IDs:** `U1` (pulse confirm), `U3` (scale+blur icon crossfade), `T1` (tabular rolling/settling numbers), `T2` (capped `35ms` stagger), `T4` (origin-aware popovers/modals), `T5` (interruptible transitions), `M6` (`⌘K` Command Palette), `L1` (structured placeholders), `L3` (`<400ms` Doherty responsiveness), `E1` (Fitts's law), `E2` (Von Restorff), `D1`/`D2`/`D3` (stat cards, hover-gated lift, semantic trend badges).
- **Excluded IDs:** `M1–M5`, `P2–P5`, `D5` (incompatible with printed-book dignity and PDF output).

---

## 6. Accessibility Floor (`axe-accessibility`)

- One `<h1>` per page; logical heading order; `<main>` and `<nav>` landmarks; auto-injected **Skip to main content** link.
- Keyboard-trapped dialogs (`⌘K` palette, Energy Desk modal) with `Escape` to close and automatic focus restoration to the triggering control.
- Visible `:focus-visible` outline (`2px solid var(--red)`, `outline-offset: 2px`) on every interactive element.
- Polite `aria-live="polite"` announcer (`#bm-sr-live`) for theme switches, tab changes, comfort updates, and copied prompts.
- Decorative SVGs carry `aria-hidden="true"`; icon-only controls carry descriptive `aria-label`s.
