import {
  DEFAULT_DREAM,
  DEFAULT_NAME,
  computeTraits,
  decodePosterCode,
  encodePosterCode,
  escapeHtml
} from './_sanitize.js'

export const config = {
  runtime: 'edge'
}

export default async function handler(request) {
  const url = new URL(request.url)
  const rawCode = url.searchParams.get('code') || ''
  const decoded = decodePosterCode(rawCode)

  const name = decoded ? decoded.name : DEFAULT_NAME
  const dream = decoded ? decoded.dream : DEFAULT_DREAM
  const edition = decoded ? decoded.edition : 'glass'
  const safeCode = encodePosterCode(name, dream, edition)
  const traits = computeTraits(name, dream)

  const origin = `${url.protocol}//${url.host}`
  const targetPath = `/?poster=${safeCode}`
  const ogImageUrl = `${origin}/api/og?code=${safeCode}`
  const pageUrl = `${origin}/p/${safeCode}`

  const title = `${name} is wanted. For: ${dream}`
  const description = `${traits.title} · ${traits.formattedBountyDisplay} · The Long Take -Soham Penshanwar`

  const safeTitle = escapeHtml(title)
  const safeDesc = escapeHtml(description)
  const safeImage = escapeHtml(ogImageUrl)
  const safePageUrl = escapeHtml(pageUrl)
  const safeTarget = escapeHtml(targetPath)
  const safeAlt = escapeHtml(`Wanted poster for ${name}`)

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}" />
  <meta name="poster-target" content="${safeTarget}" />
  <meta http-equiv="refresh" content="0;url=${safeTarget}" />

  <meta property="og:type" content="website" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${safeDesc}" />
  <meta property="og:url" content="${safePageUrl}" />
  <meta property="og:image" content="${safeImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${safeAlt}" />

  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${safeTitle}" />
  <meta name="twitter:description" content="${safeDesc}" />
  <meta name="twitter:image" content="${safeImage}" />
  <meta name="twitter:image:alt" content="${safeAlt}" />
  <script src="/poster-redirect.js" defer></script>
</head>
<body style="background:#0C1A2B;color:#E8F1EF;font-family:sans-serif;padding:2rem;">
  <p>${safeTitle}</p>
  <p><a href="${safeTarget}" style="color:#FFC24B;">Open The Long Take</a></p>
</body>
</html>`

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  })
}
