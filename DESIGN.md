# Design System — Evidence Index

> **Concept:** Two-pane interactive technical monograph built around Soham Penshanwar's verified GitHub inventory, `thesoham2203/fno`, and 5 specialized CVs — replacing scroll-heavy landing pages, SaaS card grids, and generic OS/cockpit clichés.

## 1. Adaptive Light & Dark Theme

Follows `prefers-color-scheme` automatically with a manual override button in the top bar (saved strictly in local browser storage, zero cookies/tracking).

| Token | Light (Archival Paper) | Dark (Matte Obsidian) | Role |
|---|---|---|---|
| `--bg-ground` | `#F6F7F5` | `#0E1113` | Left index rail & page canvas |
| `--bg-surface` | `#FFFFFF` | `#151A1E` | Right specimen sheet & top bar |
| `--bg-subtle` | `#EDF0EE` | `#1B2126` | Inset panels & toggle tracks |
| `--ink-primary` | `#121417` | `#ECF0F1` | High-contrast body & display ink |
| `--ink-muted` | `#4D555E` | `#9BA6AF` | Index metadata & timestamps |
| `--rule` | `#D9DFDC` | `#272E35` | Structural hairlines |
| `--accent` | `#0F5C5C` | `#52C7B8` | Active marker, links & primary actions |
| `--warn` | `#8F4F06` | `#E8AD4D` | Scope caveats & private-repo badges |
| `--diff-bad` | `#992226` | `#F28B82` | Naive approach diff lines |
| `--diff-good` | `#0D6154` | `#52C7B8` | Enforced approach & passing checks |

## 2. Responsive Layout & Interactions

- **Laptop (`>= 1024px`):** Fixed-height two-pane monograph (`380px–420px` scrollable index rail on left + fluid live specimen sheet on right). Keyboard shortcuts: `j`/`k` or `↑`/`↓` step entries, `/` focuses search.
- **Mobile (`< 1024px`):** Clean index list drills into a full-screen specimen sheet with a sticky `← Index` return bar and bottom `Previous` / `Next` controls.
- **Per-project evidence controls:**
  - `What it does` / `Scope & honesty note` toggle (reflecting actual repo attribution and caveats)
  - `Naive approach vs. what I enforced` diff toggle (`Diff` / `Naive` / `Enforced`)
  - Inline browser-local sandboxes (`PolicyVault Nexus`, `MarketLens Vol`, `AI Incident Analyzer`, `RE-DACT`)
  - Interactive pipeline stage stepper on flagship systems
