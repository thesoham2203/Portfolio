import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { validateStoryData } from '../src/data/storySchema.js'

const rootDir = process.cwd()
const distDir = path.join(rootDir, 'dist')
const ssrOutDir = path.join(rootDir, '.ssr-tmp')

// 1. Validate story.json schema & invariants
const story = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/story.json'), 'utf8'))
const schemaErrors = validateStoryData(story)
if (schemaErrors.length > 0) {
  console.error('story.json validation failed:\n' + schemaErrors.map((e) => ` - ${e}`).join('\n'))
  process.exit(1)
}
console.log('story.json schema validated.')

// 1b. Sync story.json into api/_storyData.js so Edge functions share the exact single source of truth
const storyExport = `// Auto-generated from src/data/story.json by scripts/prerender-resume.mjs\nexport const STORY_DATA = ${JSON.stringify(story)}\n`
fs.writeFileSync(path.join(rootDir, 'api/_storyData.js'), storyExport, 'utf8')

// 2. Build SSR bundle for ResumePage
await build({
  logLevel: 'silent',
  build: {
    ssr: path.join(rootDir, 'src/resume/prerender.jsx'),
    outDir: ssrOutDir,
    emptyOutDir: true,
    rollupOptions: {
      output: {
        format: 'esm',
        entryFileNames: 'prerender.mjs'
      }
    }
  }
})

// 3. Render static HTML for /resume
const ssrEntryUrl = pathToFileURL(path.join(ssrOutDir, 'prerender.mjs')).href
const { renderResumeHtml } = await import(ssrEntryUrl)
const resumeMarkup = renderResumeHtml()

// 4. Build Person JSON-LD strictly from story.json
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: story.owner.name,
  alternateName: story.owner.fullName,
  jobTitle: story.owner.role,
  description: story.owner.tagline,
  email: `mailto:${story.owner.email}`,
  url: 'https://thesoham2203.vercel.app/',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Nashik',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN'
  },
  alumniOf: story.education.map((e) => ({
    '@type': 'EducationalOrganization',
    name: e.institution
  })),
  sameAs: [story.owner.links.github, story.owner.links.linkedin]
}

const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`

// 5. Inject Person JSON-LD into dist/index.html as well
const baseHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')
const homeHtml = baseHtml.replace('</head>', `  ${jsonLdScript}\n</head>`)
fs.writeFileSync(path.join(distDir, 'index.html'), homeHtml, 'utf8')

// 6. Emit dist/resume/index.html
const resumeTitle = `${story.owner.name} — Resume | Software, AI & Backend Engineer`
const resumeDesc = `${story.owner.role}. ${story.owner.educationHeadline}. ${story.owner.tagline}`
const safeDesc = resumeDesc.replace(/"/g, '&quot;')

let resumeHtml = baseHtml
  .replace(/<title>[\s\S]*?<\/title>/, `<title>${resumeTitle}</title>`)
  .replace(/<meta name="description"[\s\S]*?\/>/, `<meta name="description" content="${safeDesc}" />`)
  .replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    '<link rel="canonical" href="https://thesoham2203.vercel.app/resume" />'
  )
  .replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    '<meta property="og:url" content="https://thesoham2203.vercel.app/resume" />'
  )
  .replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${resumeTitle}" />`
  )
  .replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${resumeTitle}" />`
  )
  .replace('</head>', `  ${jsonLdScript}\n</head>`)
  .replace('<div id="root"></div>', `<div id="root">${resumeMarkup}</div>`)

const resumeDir = path.join(distDir, 'resume')
fs.mkdirSync(resumeDir, { recursive: true })
fs.writeFileSync(path.join(resumeDir, 'index.html'), resumeHtml, 'utf8')
fs.writeFileSync(path.join(distDir, 'resume.html'), resumeHtml, 'utf8')

// 7. Clean up temporary SSR build folder
fs.rmSync(ssrOutDir, { recursive: true, force: true })
console.log('Prerendered dist/resume/index.html and injected Person JSON-LD.')
