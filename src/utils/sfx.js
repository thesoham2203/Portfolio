// Synthesized Web Audio feedback for tactical HUD interactions (muted by default).

let audioCtx = null

function getContext() {
  if (typeof window === 'undefined') return null
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) return null
  if (!audioCtx) {
    audioCtx = new AudioCtx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function playTone(freq, duration, type = 'triangle', volume = 0.05, delay = 0) {
  try {
    const ctx = getContext()
    if (!ctx) return
    const start = ctx.currentTime + delay
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, start)
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(start)
    osc.stop(start + duration + 0.02)
  } catch {
    // Ignore audio context errors in restricted environments
  }
}

export function playSfx(enabled, cue) {
  if (!enabled) return
  switch (cue) {
    case 'click':
      playTone(440, 0.06, 'triangle', 0.04)
      break
    case 'rune':
      playTone(330, 0.09, 'sine', 0.045, 0)
      playTone(495, 0.12, 'triangle', 0.04, 0.04)
      break
    case 'wheel':
      playTone(280, 0.08, 'sine', 0.04)
      playTone(420, 0.09, 'sine', 0.035, 0.03)
      break
    case 'discover':
      playTone(392, 0.1, 'triangle', 0.045, 0)
      playTone(587.33, 0.16, 'triangle', 0.05, 0.08)
      break
    case 'shard':
      playTone(659.25, 0.08, 'sine', 0.045, 0)
      playTone(987.77, 0.14, 'sine', 0.05, 0.06)
      break
    case 'mission':
      playTone(293.66, 0.14, 'triangle', 0.055, 0)
      playTone(440, 0.16, 'triangle', 0.055, 0.1)
      playTone(587.33, 0.28, 'sine', 0.06, 0.2)
      break
    case 'alert':
      playTone(190, 0.12, 'sawtooth', 0.035, 0)
      break
    default:
      break
  }
}
