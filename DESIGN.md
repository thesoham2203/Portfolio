# Design System — The Evidence Rack

> **Concept:** Full-viewport CSS 3D archival rack of 16 custom-bound engineering case folios that turn smoothly as you glide past them and unfold directly into two-page technical spreads housing verified provenance, architecture steppers, a draggable Naive-vs-Enforced diff curtain, and 4 browser-local sandboxes.

## 1. Adaptive Light & Dark Theme

Respects `prefers-color-scheme` before first paint (`src/main.jsx` + CSS custom properties) with a manual toggle stored strictly in `localStorage('sp-theme')` — zero cookies or tracking.

| Token | Light *(Warm Archival Paper)* | Dark *(Smoked Graphite Archive)* | Role |
|---|---|---|---|
| `--bg-ground` | `#ECEAE4` | `#111315` | Rack stage canvas (+ subtle inline SVG grain) |
| `--bg-sheet` | `#F7F5F0` | `#181B1F` | Folio cover faces & open two-page spread |
| `--bg-subtle` | `#E3E0D8` | `#20242A` | Inset panels & toggle tracks |
| `--ink-primary` | `#151618` | `#EDECE8` | Primary text (`15.05:1` / `15.75:1`) |
| `--ink-muted` | `#575550` | `#9D9B93` | Metadata & labels (`6.19:1` / `6.69:1`) |
| `--accent` | `#0E5A58` | `#55C4B6` | Primary actions & active indicators (`6.66:1` / `8.83:1`) |
| `--seal` | `#8F4608` | `#E6A94D` | Private, collaborator & caveat seals (`6.32:1` / `8.35:1`) |
| `--diff-bad` | `#9E2A2B` | `#EC837B` | Naive diff side (`6.84:1` / `6.66:1`) |
| `--diff-good` | `#0E5A58` | `#55C4B6` | Enforced diff side |

## 2. Typography (100% Self-Hosted, Strict CSP)

- **Display & Folio Covers:** `Gloock` (`400`, preloaded `/fonts/gloock-latin-400.woff2`)
- **UI, Body & Specs:** `Hanken Grotesk Variable` (`400–600`, measure `<= 62ch`)
- **Catalog Stamps, Diffs, Logs & Metrics:** `JetBrains Mono` (`400–500`, `tabular-nums`)

## 3. Architecture & Accessibility

- **Desktop (`>= 1024px`):** Single-`rAF` CSS 3D horizontal rack (spine `90°` → cover `14°`), drag/wheel/click/`←`/`→`/`j`/`k`/`Enter`/`/` controls, and optional hairline `OPEN` ring cursor (`@media (pointer:fine)`).
- **Mobile (`< 1024px`):** Touch-swipeable horizontal scroll-snap cover deck opening into a vertical-scrolling folio spread with sticky `← Rack` and bottom `Prev`/`Next` controls.
- **Reduced motion:** `prefers-reduced-motion: reduce` disables 3D tilt, rack momentum, unfold animation, paper grain, and custom cursor.
- **Fast recruiter routes:** `Career` sheet, `CVs (6)` sheet (Master Verified PDF + 5 role-tailored PDFs), `Ask` (`/api/log`), and prerendered zero-JS `/resume`.
