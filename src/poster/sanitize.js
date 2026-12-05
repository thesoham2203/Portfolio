// Defensive sanitization, encoding, and escaping for visitor wanted posters.

const BIDI_AND_CONTROL_RE = /[\u0000-\u001F\u007F-\u009F\u061C\u200D\u200E\u200F\u202A-\u202E\u2066-\u2069\uFE00-\uFE0F]/gu
const ALLOWED_CHAR_RE = /[\p{L}\p{M}\p{N} .\-_'&!?,]/u

// Compact English + Hinglish blocklist (swaps to neutral fallback instead of erroring)
const BLOCKLIST_RE =
  /\b(fuck|shit|bitch|asshole|cunt|dick|porn|rape|nazi|whore|slut|bastard|chutiya|madarchod|behenchod|bhenchod|bhosdike|bsdk|gaand|gandu|harami|kamina|kamine|randi|launda|lund|chodu)\b/i

export const DEFAULT_POSTER_NAME = 'Wayfarer'
export const DEFAULT_POSTER_DREAM = 'To build something worth trusting'
export const VALID_EDITIONS = ['glass', 'dawn', 'night']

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

  if (BLOCKLIST_RE.test(capped)) {
    return fallback
  }
  return capped
}

export function sanitizePosterPayload(rawName, rawDream, rawEdition = 'glass') {
  return {
    name: sanitizePosterText(rawName, 24, DEFAULT_POSTER_NAME),
    dream: sanitizePosterText(rawDream, 40, DEFAULT_POSTER_DREAM),
    edition: sanitizeEdition(rawEdition)
  }
}

export function encodePosterCode(rawName, rawDream, rawEdition = 'glass') {
  const { name, dream, edition } = sanitizePosterPayload(rawName, rawDream, rawEdition)
  const payload = edition === 'glass' ? { n: name, d: dream, v: 1 } : { n: name, d: dream, t: edition, v: 1 }
  const json = JSON.stringify(payload)
  const bytes = new TextEncoder().encode(json)
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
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
    return sanitizePosterPayload(parsed.n, parsed.d, parsed.t)
  } catch {
    return null
  }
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
