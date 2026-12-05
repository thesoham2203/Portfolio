// Shared Edge-compatible sanitization & poster trait computation (zero DOM/Node-fs deps).

const BIDI_AND_CONTROL_RE = /[\u0000-\u001F\u007F-\u009F\u061C\u200D\u200E\u200F\u202A-\u202E\u2066-\u2069\uFE00-\uFE0F]/gu
const ALLOWED_CHAR_RE = /[\p{L}\p{M}\p{N} .\-_'&!?,]/u
const LATIN_RENDERABLE_RE = /^[\u0020-\u00FF]+$/

const BLOCKLIST_RE =
  /\b(fuck|shit|bitch|asshole|cunt|dick|porn|rape|nazi|whore|slut|bastard|chutiya|madarchod|behenchod|bhenchod|bhosdike|bsdk|gaand|gandu|harami|kamina|kamine|randi|launda|lund|chodu)\b/i

export const DEFAULT_NAME = 'Wayfarer'
export const DEFAULT_DREAM = 'To build something worth trusting'
export const VALID_EDITIONS = ['glass', 'dawn', 'night']

const TITLES = [
  'Cartographer',
  'Lantern Keeper',
  'Quartermaster',
  'Pathfinder',
  'Tidewatcher',
  'Harbor Master',
  'Stormreader',
  'Night Pilot',
  'Lighthouse Keeper',
  'Chartmaker',
  'Deckhand',
  'Wayfinder'
]

const MIN_BOUNTY = 50000
const MAX_BOUNTY = 1249000
const OWNER_BOUNTY = 1250000

export function sanitizeEdition(raw) {
  return VALID_EDITIONS.includes(raw) ? raw : 'glass'
}

export function sanitizePosterText(raw, maxLen, fallback) {
  if (typeof raw !== 'string') return fallback
  const stripped = raw.replace(BIDI_AND_CONTROL_RE, '')
  let filtered = ''
  for (const ch of stripped) {
    if (ALLOWED_CHAR_RE.test(ch)) {
      filtered += ch
    }
  }
  const collapsed = filtered.replace(/\s+/g, ' ').trim()
  if (!collapsed) return fallback

  const capped = Array.from(collapsed).slice(0, maxLen).join('').trim()
  if (!capped) return fallback

  if (BLOCKLIST_RE.test(capped)) return fallback
  return capped
}

export function decodePosterCode(code) {
  if (typeof code !== 'string' || code.length === 0 || code.length > 512) {
    return null
  }
  if (!/^[A-Za-z0-9_-]+$/.test(code)) {
    return null
  }
  try {
    const padded = code.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((code.length + 3) % 4)
    const binary = atob(padded)
    if (binary.length > 384) return null
    const bytes = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i)
    }
    const text = new TextDecoder('utf-8', { fatal: true }).decode(bytes)
    const parsed = JSON.parse(text)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null
    if (parsed.v !== 1 || typeof parsed.n !== 'string' || typeof parsed.d !== 'string') {
      return null
    }
    return {
      name: sanitizePosterText(parsed.n, 24, DEFAULT_NAME),
      dream: sanitizePosterText(parsed.d, 40, DEFAULT_DREAM),
      edition: sanitizeEdition(parsed.t)
    }
  } catch {
    return null
  }
}

export function encodePosterCode(name, dream, edition = 'glass') {
  const safeName = sanitizePosterText(name, 24, DEFAULT_NAME)
  const safeDream = sanitizePosterText(dream, 40, DEFAULT_DREAM)
  const safeEdition = sanitizeEdition(edition)
  const payload =
    safeEdition === 'glass'
      ? { n: safeName, d: safeDream, v: 1 }
      : { n: safeName, d: safeDream, t: safeEdition, v: 1 }
  const json = JSON.stringify(payload)
  const bytes = new TextEncoder().encode(json)
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/`/g, '&#96;')
}

function fnv1a(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

export function computeTraits(name, dream) {
  const seed = `${String(name).toLowerCase()}|${String(dream).toLowerCase()}`
  const h1 = fnv1a(seed)
  const h2 = fnv1a(`title:${seed}`)
  const h3 = fnv1a(`serial:${seed}`)
  const title = TITLES[h2 % TITLES.length]
  const rawRange = Math.max(1000, MAX_BOUNTY - MIN_BOUNTY)
  const stepped = Math.round((MIN_BOUNTY + (h1 % rawRange)) / 1000) * 1000
  const bounty = Math.min(stepped, OWNER_BOUNTY - 1000, MAX_BOUNTY)
  const serial = `TL-${String(1000 + (h3 % 9000))}`
  return {
    title,
    bounty,
    serial,
    formattedBounty: `B ${bounty.toLocaleString('en-US')}`,
    formattedBountyDisplay: `฿${bounty.toLocaleString('en-IN')}`
  }
}

export function isLatinRenderable(text) {
  return LATIN_RENDERABLE_RE.test(String(text || ''))
}

export function extractSafeInitials(text) {
  const asciiWords = String(text || '')
    .normalize('NFKD')
    .replace(/[^\x20-\x7E]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  if (asciiWords.length === 0) return 'WF'
  if (asciiWords.length === 1) return asciiWords[0].slice(0, 2).toUpperCase()
  return (asciiWords[0][0] + asciiWords[1][0]).toUpperCase()
}
