# Design System — The Long Take

> **Rule:** One Piece is the world. God of War is the camera.

## 1. Color Palette & WCAG AA Contrast

Sky gradients interpolate across scroll progress through CSS custom properties, while readable UI surfaces stay anchored on **Midnight Brine** (`#0C1A2B`) so contrast holds across every time-of-day phase.

| Token | Hex | Role |
|---|---|---|
| `--midnight-brine` | `#0C1A2B` | Night sky, card/HUD surface, dark ink on Sea Glass paper |
| `--predawn-indigo` | `#2A3A66` | Dawn upper sky |
| `--dawn-peach` | `#F6B38A` | Dawn horizon & golden-hour transition |
| `--tidewater` | `#1F6F78` | Day sea fill |
| `--tidewater-ink` | `#184F56` | AA-compliant secondary ink on Sea Glass paper (`>= 7.1:1`) |
| `--sea-glass` | `#CFE6E1` | Day sky & paper background (`/resume`, poster) |
| `--ink-on-dark` | `#E8F1EF` | Primary text on dark (`15.08:1` on `#0C1A2B`) |
| `--ink-muted-dark` | `#B6CBC6` | Muted text on dark (`>= 9.4:1` on `#0C1A2B`) |
| `--lantern` | `#FFC24B` | Sole interactive accent & night point-light (`10.89:1` on `#0C1A2B`) |
| `--storm-slate` | `#3A4558` | Chapter 3 storm sky |

## 2. Typography

- **Display:** `Gloock` (self-hosted Latin `.woff2`, preloaded for Prologue, `line-height: 1.1`).
- **UI & Body:** `Hanken Grotesk Variable` (self-hosted Latin `.woff2`, `17px` mobile / `18px` desktop, `line-height: 1.55`, measure `<= 68ch`).
- **Monospace:** `JetBrains Mono` (self-hosted Latin `.woff2`, lazy-loaded for real code, endpoints, logs, and JSON only).

## 3. World, Camera & "The Sea Forgets"

- **World & Camera:** Sticky `100svh` stage inside a tall native scroll container (`700svh` desktop / `800svh` mobile). Parallax factors: sky `0`, far islands `0.2`, mid islands `0.5`, near swell `1.0`, foreground foam `1.3`. Ship stays near `30%` viewport width.
- **The Sea Forgets:** Passed stations fade SVG art to `~10%` opacity under a tiled mist/grain layer and overlay decorative `scaleX` redaction bars across text blocks (a nod to `RE-DACT`). Real DOM text remains readable by assistive tech and crawlers, and restores when scrolling back.
- **Reduced Motion:** `prefers-reduced-motion: reduce` disables horizontal camera motion and renders chapters as a static vertical stack.
