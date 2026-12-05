// Interpolates sky and sea palette keyframes across scroll progress p in [0, 1].

const KEYFRAMES = [
  {
    at: 0.0,
    skyTop: [12, 26, 43],     // Midnight Brine #0C1A2B
    skyBottom: [19, 37, 59],
    seaNear: [9, 21, 36],
    seaFg: [5, 13, 23],
    stars: 0.9,
    rain: 0
  },
  {
    at: 0.19,
    skyTop: [42, 58, 102],    // Pre-dawn Indigo #2A3A66
    skyBottom: [246, 179, 138], // Dawn Peach #F6B38A
    seaNear: [18, 43, 59],
    seaFg: [12, 26, 43],
    stars: 0.25,
    rain: 0
  },
  {
    at: 0.39,
    skyTop: [207, 230, 225],  // Sea Glass #CFE6E1
    skyBottom: [165, 206, 202],
    seaNear: [31, 111, 120],  // Tidewater #1F6F78
    seaFg: [20, 78, 86],
    stars: 0,
    rain: 0
  },
  {
    at: 0.60,
    skyTop: [12, 26, 43],     // Midnight Brine #0C1A2B
    skyBottom: [58, 69, 88],  // Storm Slate #3A4558
    seaNear: [11, 22, 36],
    seaFg: [6, 14, 24],
    stars: 0,
    rain: 0.85
  },
  {
    at: 0.80,
    skyTop: [56, 62, 92],
    skyBottom: [246, 179, 138], // Golden hour peach-amber
    seaNear: [21, 70, 78],
    seaFg: [12, 36, 46],
    stars: 0.2,
    rain: 0
  },
  {
    at: 1.0,
    skyTop: [12, 26, 43],     // Midnight Brine #0C1A2B
    skyBottom: [18, 36, 58],
    seaNear: [8, 19, 32],
    seaFg: [5, 13, 23],
    stars: 0.95,
    rain: 0
  }
]

function lerp(a, b, t) {
  return a + (b - a) * t
}

function lerpRgb(c1, c2, t) {
  const r = Math.round(lerp(c1[0], c2[0], t))
  const g = Math.round(lerp(c1[1], c2[1], t))
  const b = Math.round(lerp(c1[2], c2[2], t))
  return `rgb(${r}, ${g}, ${b})`
}

export function applySkyVars(el, progress) {
  if (!el) return
  const p = Math.max(0, Math.min(1, progress))

  let k0 = KEYFRAMES[0]
  let k1 = KEYFRAMES[KEYFRAMES.length - 1]
  for (let i = 0; i < KEYFRAMES.length - 1; i += 1) {
    if (p >= KEYFRAMES[i].at && p <= KEYFRAMES[i + 1].at) {
      k0 = KEYFRAMES[i]
      k1 = KEYFRAMES[i + 1]
      break
    }
  }

  const span = Math.max(0.0001, k1.at - k0.at)
  const t = (p - k0.at) / span

  el.style.setProperty('--sky-top', lerpRgb(k0.skyTop, k1.skyTop, t))
  el.style.setProperty('--sky-bottom', lerpRgb(k0.skyBottom, k1.skyBottom, t))
  el.style.setProperty('--sea-near', lerpRgb(k0.seaNear, k1.seaNear, t))
  el.style.setProperty('--sea-fg', lerpRgb(k0.seaFg, k1.seaFg, t))
  el.style.setProperty('--star-opacity', lerp(k0.stars, k1.stars, t).toFixed(3))
  el.style.setProperty('--rain-opacity', lerp(k0.rain, k1.rain, t).toFixed(3))
}
