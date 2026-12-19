# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary users:** Technical recruiters and engineering hiring managers evaluating **Soham Penshanwar** (`thesoham2203`) for **full-time software, AI, and backend engineering roles**.
- **Secondary users:** Engineering peers and technical visitors exploring project architectures, interactive system missions, or shareable sea-chart cards (`/p/:code`).

## Product Purpose
Personal engineering portfolio (**The Long Take**, live at `https://thesoham2203.vercel.app/`) demonstrating Soham's work across privacy-first AI systems, compliance-grade financial backends, and reliable full-stack engineering.

Success means:
- Hiring evaluators can verify Soham's current role (`Technology & Operations Lead @ AARESS Enterprises`), education (`B.Tech AI & Data Science (Hons. Cyber Security)`, CGPA 8.17), engineering experience, and CV/contact channels quickly—either via the interactive voyage (`/`) or the zero-JavaScript static resume (`/resume`).
- Technical evaluators can inspect real system pipelines, security trade-offs, and interactive in-browser sandboxes rather than relying on static summaries alone.

## Positioning
- **Dual-mode hiring surface from a single canonical dataset:** `src/data/story.json` (validated at build/test time by `src/data/storySchema.js`) feeds both a scroll-driven maritime narrative (`/`) and a prerendered, zero-JavaScript static resume (`/resume` with `Person` JSON-LD).
- **Verifiable systems proof over bare claims:** Detailed 4-stage pipeline steps (`flowSteps`), threat/countermeasure trade-offs, security specifications, and three playable in-browser missions (`PolicyVault Nexus` least-privilege consent/TTL gating, `AI Incident Analyzer` deterministic severity floors + citation checking, and `REDACT / RE-DACT` PII masking simulation) let evaluators test system guarantees firsthand.
- **Privacy by design as product behavior:** Zero cookies, zero analytics packages, zero third-party font or image CDNs, strict `vercel.json` security/CSP headers, and ephemeral browser-tab-only Q&A history in the Portfolio Assistant (`/api/log`).

## Operating Context
- **Recruiter & hiring review:** Fast verification of availability, work history (AARESS Enterprises, Insnapsys Technologies Pvt. Ltd., Prime Academy, Calibers Infotech), projects, awards, and CV download (`public/Soham_CV.pdf`), including reduced-motion, `saveData`, low-memory, or JavaScript-disabled sessions via `/resume`.
- **Technical evaluation & Q&A:** Reviewing GitHub repositories (`thesoham2203`, 31 public repos), stepping through architecture pipelines and interactive sandboxes, and asking portfolio-grounded questions through `/api/log`.
- **Sharing & outreach:** Creating deterministic Wanted-poster sea cards with client-side PNG export (`PosterModal`) and shareable Open Graph links (`/p/:code`, `/api/og`), alongside direct outreach via email (`sohampilot0@gmail.com`), GitHub, and LinkedIn.

## Capabilities and Constraints
- **Core capabilities (all four preserved):**
  1. **Continuous Voyage & Static Resume (`/`, `/resume`):** Six-station chronology (Prologue + Chapters 1–5 covering 2018–Present) paired with prerendered `dist/resume.html` and `dist/resume/index.html`.
  2. **Project Deep-Dives & Interactive Missions:** 11 verified projects (led by `PolicyVault Nexus`, `AI Incident Analyzer`, `REDACT / RE-DACT`, `Agent-Desk & FinDesk`, `Personal Mailtrack`, and `ANPR Edge Toll System`), with playable sandboxes for `policyvault`, `incident`, and `redact`.
  3. **Portfolio Assistant (`/api/log`):** Vercel Edge Q&A function calling Groq (`openai/gpt-oss-20b` default, overridable via `GROQ_MODEL`, requires `GROQ_API_KEY`), strictly grounded in `api/_storyData.js`, enforcing 6000-byte body / 400-char prompt / 6-turn / 240-output-token limits, per-isolate rate limiting, and sanitized error logs (only HTTP status and upstream request ID; never prompt text, API keys, or raw provider errors).
  4. **Sea-Chart Share Cards (`/p/:code`, `/api/og`):** Client-side canvas PNG export/posterization (`PosterModal`) and Edge Open Graph card rendering (`api/og.jsx`, `api/p.js`) with input sanitization (`sanitize.js`, `_sanitize.js`).
- **Data, test & security invariants:**
  - `src/data/storySchema.js` enforces 6 chapters, 1–14-word narration cues, `policyvault` first in `projects`, 4+ experience roles, 2+ education records, 6+ awards, 4+ leadership roles, 4+ skill categories, and 12 poster titles.
  - `tests/story.test.mjs` verifies `owner.role` (`AARESS Enterprises`), `owner.roleLine` (`full-time`), >=3 `primaryProofs`, chapter `navLabel`s, and forbids `ownerBounty` / `bountyRange` or reward figures (`1250000`, `1249000`).
  - Strict privacy & security boundary: zero cookies, zero tracking/analytics, self-hosted fonts only, and strict `vercel.json` CSP (`default-src 'self'`, `connect-src 'self'`, `frame-ancestors 'none'`).
  - **Legacy doc boundary:** `CLAUDE.md` documents the superseded multi-page `content.json` build and is treated as legacy; `README.md`, `src/data/story.json`, and active `src/` + `api/` modules are canonical.

## Brand Commitments
- **Identity & Voice:** Soham Penshanwar (`thesoham2203`), Nashik, Maharashtra, India. Core thesis: *"I build systems that keep what matters safe, and let go of the rest."* Voice is calm, direct, concise, and strictly factual without hype or fabricated claims.
- **Fact & IP accuracy:** Preserve exact identifiers and verified figures (`SW-49957/2025-CO`, `PS-1678`, `CGPA: 8.17`, `87.14%`, `7,000+ teams`, `31` public repos, `₹5L+` CSI budget).
- **Audio restraint:** Procedural Web Audio ocean ambience defaults to off and only starts on explicit user action.

## Evidence on Hand
- **Canonical structured data:** `src/data/story.json` (synced into `api/_storyData.js` during `npm run build` via `scripts/prerender-resume.mjs`).
- **Verified files & links:**
  - `public/Soham_CV.pdf` (canonical downloadable CV; `CVs/` holds role-specific LaTeX/PDF CVs outside the web build path).
  - `public/Profesional photo.jpg` (author portrait referenced as `/Profesional%20photo.jpg`).
  - `public/og/home.png`, SVG favicons, and `public/site.webmanifest`.
  - Verified external URLs in `story.json`: GitHub (`https://github.com/thesoham2203`), LinkedIn (`https://www.linkedin.com/in/thesoham2203/`), `AI Incident Analyzer` demo (`https://youtu.be/Do0RXfE05CQ`), and project repositories.
- **Absences (do not fabricate):** No client/employer testimonials, no visitor analytics or counts, no GitHub star/follower counts, and no bounty/reward claims.

## Product Principles
1. **Single source of truth across modes:** Narrative voyage and static recruiter resume must derive from the same validated dataset (`src/data/story.json`).
2. **Demonstrate constraints rather than asserting them:** Prove security, privacy, and reliability engineering through architecture pipelines and interactive sandboxes.
3. **Never trap evaluators in motion or scripts:** Keep an immediate, zero-JavaScript `/resume` escape hatch visible and accessible at all times.
4. **Privacy by default, zero persistence:** Collect no cookies or analytics, retain no chat logs server-side, and self-host all runtime assets.
5. **Factual precision over embellishment:** Keep verified metrics, dates, copyright numbers, and absences untouched; never invent social proof.

## Accessibility & Inclusion
- **Reduced motion & low-bandwidth support:** Honors `prefers-reduced-motion: reduce` (renders chapters as a static vertical stack) and surfaces an immediate `/resume` escape banner for reduced-motion, `navigator.connection.saveData`, or low-memory (`deviceMemory <= 2`) sessions.
- **Keyboard, screen reader & touch compatibility:** Preserves native vertical scrolling (no scroll-jacking), keyboard-focusable chapter controls and `FocusModal` dialogs, `aria-pressed` / `aria-current` / `aria-live` semantics, accessible DOM text behind visual redaction overlays, and `>= 44px` interactive tap targets.
- **Contrast & legibility:** Committed to WCAG AA contrast across dark and light surfaces (`DESIGN.md` tracks the concrete visual tokens).
