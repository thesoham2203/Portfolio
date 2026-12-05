// Procedural Web Audio API ocean surf + calm ambient harmonic pad.
// Off by default, lazy-loaded on toggle, zero audio asset bytes (well under 300 KB).

let ctx = null
let masterGain = null
let surfFilter = null
let surfLfo = null
let active = false
const nodes = []

function createNoiseBuffer(audioCtx) {
  const sampleRate = audioCtx.sampleRate
  const length = sampleRate * 4
  const buffer = audioCtx.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)
  let lastOut = 0
  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1
    // Brown/pinkish warm sea noise
    lastOut = (lastOut + 0.025 * white) / 1.025
    data[i] = lastOut * 2.8
  }
  return buffer
}

export function startAmbientAudio(stormIntensity = 0) {
  if (typeof window === 'undefined') return false
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return false

  if (!ctx) {
    ctx = new AudioCtx()
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {})
  }
  if (active) return true

  masterGain = ctx.createGain()
  masterGain.gain.setValueAtTime(0.0001, ctx.currentTime)
  masterGain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 1.2)
  masterGain.connect(ctx.destination)

  // Ocean surf layer
  const noiseSrc = ctx.createBufferSource()
  noiseSrc.buffer = createNoiseBuffer(ctx)
  noiseSrc.loop = true

  surfFilter = ctx.createBiquadFilter()
  surfFilter.type = 'lowpass'
  surfFilter.frequency.setValueAtTime(340 + stormIntensity * 280, ctx.currentTime)
  surfFilter.Q.setValueAtTime(0.7, ctx.currentTime)

  const surfGain = ctx.createGain()
  surfGain.gain.setValueAtTime(0.45, ctx.currentTime)

  // Slow swell LFO modulating surf filter cutoff
  surfLfo = ctx.createOscillator()
  surfLfo.type = 'sine'
  surfLfo.frequency.setValueAtTime(0.11, ctx.currentTime)
  const lfoGain = ctx.createGain()
  lfoGain.gain.setValueAtTime(140, ctx.currentTime)
  surfLfo.connect(lfoGain)
  lfoGain.connect(surfFilter.frequency)

  noiseSrc.connect(surfFilter)
  surfFilter.connect(surfGain)
  surfGain.connect(masterGain)

  noiseSrc.start()
  surfLfo.start()
  nodes.push(noiseSrc, surfLfo, surfFilter, surfGain, lfoGain)

  // Subtle warm D-fifth lantern drone
  for (const freq of [146.83, 220.0]) {
    const osc = ctx.createOscillator()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    const padGain = ctx.createGain()
    padGain.gain.setValueAtTime(0.03, ctx.currentTime)
    osc.connect(padGain)
    padGain.connect(masterGain)
    osc.start()
    nodes.push(osc, padGain)
  }

  active = true
  return true
}

export function updateAmbientStorm(stormIntensity = 0) {
  if (!active || !ctx || !surfFilter) return
  const target = 340 + Math.max(0, Math.min(1, stormIntensity)) * 320
  surfFilter.frequency.setTargetAtTime(target, ctx.currentTime, 0.35)
}

export function stopAmbientAudio() {
  if (!ctx || !active) return
  try {
    if (masterGain) {
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15)
    }
    setTimeout(() => {
      nodes.forEach((n) => {
        try {
          if (typeof n.stop === 'function') n.stop()
          n.disconnect()
        } catch {}
      })
      nodes.length = 0
      active = false
    }, 220)
  } catch {
    active = false
  }
}
