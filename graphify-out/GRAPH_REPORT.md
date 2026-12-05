# Graph Report - Portfolio  (2026-12-05)

## Corpus Check
- Corpus is ~23,767 words - fits in a single context window. You may not need a graph.

## Summary
- 196 nodes · 372 edges · 18 communities (15 shown, 3 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 12 edges (avg confidence: 0.91)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Build & Package Dependencies
- Project Docs & Legacy Architecture
- CV Profile & Achievements
- Interactive Live Demos & Sandboxes
- Hero, Command Palette & Icons
- App Shell & Game Progression
- Portfolio Data & Experience
- Work Showcase & Accent Styling
- Playable World & Relic Map
- Vercel Deployment Config
- Primary Codex Favicon
- Static Codex Favicon
- Navigation & GitHub Credentials
- Apple Touch Icon Emblem
- Web Audio Sound Effects
- Professional Portrait Asset

## God Nodes (most connected - your core abstractions)
1. `Icon()` - 24 edges
2. `Soham A. Penshanwar` - 20 edges
3. `react` - 18 edges
4. `PortfolioPage()` - 16 edges
5. `formatBounty()` - 9 edges
6. `content.json Data Model` - 8 edges
7. `WorkSection()` - 7 edges
8. `PROFILE` - 7 edges
9. `getAccent()` - 7 edges
10. `CredentialsSection()` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Search Engine Crawler Policy (robots.txt)` --conceptually_related_to--> `Soham Portfolio (soham-portfolio)`  [INFERRED]
  public/robots.txt → CLAUDE.md
- `README Design System & Visual Themes` --semantically_similar_to--> `Portfolio Design System & Visual Identity`  [INFERRED] [semantically similar]
  README.md → CLAUDE.md
- `Vercel 404 SPA Routing Fix` --semantically_similar_to--> `Vercel SPA Deployment`  [INFERRED] [semantically similar]
  README.md → CLAUDE.md
- `PortfolioPage()` --calls--> `CommandPalette()`  [EXTRACTED]
  src/App.jsx → src/components/CommandPalette.jsx
- `PortfolioPage()` --calls--> `CredentialsSection()`  [EXTRACTED]
  src/App.jsx → src/components/CredentialsSection.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Portfolio Glassmorphic Neon Design System** -soham_portfolio_notes_design_guidelines, claude_design_system, readme_design_system, claude_background_animation_jsx [INFERRED 0.85]
- **Active Multi-Page SPA Shell** -index_sovereign_codex_shell, claude_app_jsx, claude_navigation_jsx, claude_projects_page_jsx, claude_footer_jsx [EXTRACTED 1.00]
- **Portfolio Showcase Projects in content.json** -claude_redact_privacy_shield, claude_anpr_toll_collection, claude_policyvault_nexus, claude_crowd_counting_csrnet, claude_isl_recognition, claude_smart_irrigation [EXTRACTED 1.00]
- **Privacy-Preserving & Data-Compliance Projects** -public_soham_cv_capsule, public_soham_cv_policyvault_nexus, public_soham_cv_biomesh, public_soham_cv_redact [INFERRED 0.85]
- **National Hackathon Achievements** -public_soham_cv_suraksha_cyber_hackathon, public_soham_cv_hackoverflow_3_0, public_soham_cv_techfiesta_pict_pune, public_soham_cv_smart_india_hackathon [EXTRACTED 1.00]
- **Codex SP Emblem Visual Layers** -public_apple_touch_icon_obsidian_base, public_apple_touch_icon_octagonal_runic_compass_frame, public_apple_touch_icon_sp_monogram, public_apple_touch_icon_emerald_tactical_beacon [EXTRACTED 1.00]
- **Codex Emblem Visual Composition** -public_favicon_obsidian_base, public_favicon_runic_compass_frame, public_favicon_sp_monogram, public_favicon_telemetry_beacon [EXTRACTED 1.00]

## Communities (18 total, 3 thin omitted)

### Community 0 - "Build & Package Dependencies"
Cohesion: 0.09
Nodes (29): dependencies, react@^19.2.5, react-dom@^19.2.5, react-router-dom@^7.14.2, @vercel/analytics@^2.0.1, devDependencies, autoprefixer@^10.4.14, postcss@^8.4.24 (+21 more)

### Community 1 - "Project Docs & Legacy Architecture"
Cohesion: 0.08
Nodes (24): ANPR Toll Collection System, App.jsx Root Component, BackgroundAnimation.jsx, content.json Data Model, Crowd Counting using CSRNet, Footer.jsx, Indian Sign Language Recognition, Navigation.jsx Active Navbar (+16 more)

### Community 2 - "CV Profile & Achievements"
Cohesion: 0.09
Nodes (28): AARESS Enterprises, Agent Desk, Agentic AI Lead-Generation Pipeline, ANPR Based Toll Collection System, BioMesh, B.Tech in AI & Data Science (Hons. Cyber Security), Capsule, CSI KKWIEER (+20 more)

### Community 3 - "Interactive Live Demos & Sandboxes"
Cohesion: 0.29
Nodes (13): ALL_SCOPES, IncidentAnalyzerDemo(), LiveDemoRunner(), MissionBanner(), PolicyVaultDemo(), RedactDemo(), analyzeIncidentLogs(), buildPolicyVaultPayload() (+5 more)

### Community 4 - "Hero, Command Palette & Icons"
Cohesion: 0.33
Nodes (8): react, CommandPalette(), HeroSection(), HeroTraceWidget(), TRACE_PRESETS, Icon(), MissionToast(), PROOF_HIGHLIGHTS

### Community 5 - "App Shell & Game Progression"
Cohesion: 0.30
Nodes (9): App(), PortfolioPage(), ContactFooter(), ExperienceSection(), PlayableWorld(), RadialWheel(), computeProgression(), loadGameState() (+1 more)

### Community 6 - "Portfolio Data & Experience"
Cohesion: 0.31
Nodes (8): LANG_COLORS, ACHIEVEMENTS, EDUCATION, EXPERIENCE, GITHUB_FALLBACK, LEADERSHIP, PROFILE, SKILLS

### Community 7 - "Work Showcase & Accent Styling"
Cohesion: 0.50
Nodes (5): BentoDiagram(), WorkSection(), PROJECT_CATEGORIES, CATEGORY_ACCENTS, getAccent()

### Community 8 - "Playable World & Relic Map"
Cohesion: 0.39
Nodes (5): SYSTEMS, INITIAL_GAME_STATE, MAP_RELICS, SYSTEM_GAME_META, WORLD_ZONES

### Community 9 - "Vercel Deployment Config"
Cohesion: 0.25
Nodes (7): buildCommand, devCommand, framework, installCommand, outputDirectory, rewrites, version

### Community 10 - "Primary Codex Favicon"
Cohesion: 0.40
Nodes (6): Forged Gold Gradient, Obsidian Codex Base, Octagonal Runic Compass Frame, SP Portfolio Favicon, Forged-Gold SP Monogram, Active Telemetry Zero-Persistence Beacon

### Community 11 - "Static Codex Favicon"
Cohesion: 0.40
Nodes (6): codexBg Gradient, Emerald Status Indicator Dot, Static Favicon SVG, forgedGold Gradient, Octagonal Codex Frame and Cardinal Ticks, SP Monogram Paths

### Community 12 - "Navigation & GitHub Credentials"
Cohesion: 0.40
Nodes (4): CredentialsSection(), NAV_LINKS, TopNav(), formatBounty()

### Community 13 - "Apple Touch Icon Emblem"
Cohesion: 0.50
Nodes (5): Apple Touch Icon (SP Codex Emblem), Emerald Tactical Beacon, Obsidian Base (codexBg & forgedGold Frame), Octagonal Runic Compass Frame, Bold SP Monogram

### Community 14 - "Web Audio Sound Effects"
Cohesion: 0.83
Nodes (3): getContext(), playSfx(), playTone()

## Knowledge Gaps
- **29 isolated node(s):** `BackgroundAnimation.jsx`, `Footer.jsx`, `ProjectCard.jsx (Legacy)`, `ANPR Toll Collection System`, `Crowd Counting using CSRNet` (+24 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 55 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** -run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `Hero, Command Palette & Icons` to `Build & Package Dependencies`, `Interactive Live Demos & Sandboxes`, `App Shell & Game Progression`, `Portfolio Data & Experience`, `Work Showcase & Accent Styling`, `Playable World & Relic Map`, `Navigation & GitHub Credentials`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **What connects `BackgroundAnimation.jsx`, `Footer.jsx`, `ProjectCard.jsx (Legacy)` to the rest of the system?**
  _29 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Build & Package Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08602150537634409 - nodes in this community are weakly interconnected._
- **Why does `Icon()` connect `Hero, Command Palette & Icons` to `Interactive Live Demos & Sandboxes`, `App Shell & Game Progression`, `Portfolio Data & Experience`, `Work Showcase & Accent Styling`, `Playable World & Relic Map`, `Navigation & GitHub Credentials`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Should `Project Docs & Legacy Architecture` be split into smaller, more focused modules?**
  _Cohesion score 0.07816091954022988 - nodes in this community are weakly interconnected._
- **Should `CV Profile & Achievements` be split into smaller, more focused modules?**
  _Cohesion score 0.09259259259259259 - nodes in this community are weakly interconnected._