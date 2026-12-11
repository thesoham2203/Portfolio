# Soham Penshanwar -The Long Take

Personal portfolio of **Soham Penshanwar**, rebuilt as a continuous, scroll-driven maritime story (**The Long Take**) paired with a static, prerendered `/resume` view.

- **Live:** https://thesoham2203.vercel.app/
- **Resume view:** https://thesoham2203.vercel.app/resume

## Architecture

- **Framework:** React 19 + Vite 7 + Tailwind CSS
- **Single Source of Truth:** [`src/data/story.json`](src/data/story.json) validated by [`src/data/storySchema.js`](src/data/storySchema.js) feeds both `/` and `/resume`.
- **Routes:**
  - `/` -*The Long Take* continuous voyage (Prologue + Chapters 1–5)
  - `/resume` -Prerendered static resume (`dist/resume.html` & `dist/resume/index.html`) readable with JavaScript disabled, with `Person` JSON-LD
  - `/p/:code` & `/api/og` — Wanted-poster share cards with Open Graph previews
  - `/api/log` — “Portfolio Assistant” portfolio-grounded Q&A Edge function (Groq `openai/gpt-oss-20b` by default; override with `GROQ_MODEL`; requires `GROQ_API_KEY`) + procedural Web Audio ocean ambience (off by default)
- **Privacy by Design:** Zero cookies, zero analytics packages, zero third-party font or image CDNs. All fonts (`Gloock`, `Hanken Grotesk Variable`, `JetBrains Mono`) are self-hosted via `@fontsource`.

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start Vite dev server on port 5173
npm run build    # Production build + story.json validation + /resume prerender
npm run preview  # Preview dist/ locally
```

## Security & Performance

- Strict security headers configured in [`vercel.json`](vercel.json) (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Animations restricted to GPU-composited `transform`, `opacity`, and small-element `clip-path`.
- Native vertical scroll drives the camera without scroll-jacking; `prefers-reduced-motion` renders a static vertical stack.
