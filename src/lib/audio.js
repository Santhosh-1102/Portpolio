// Minimal Web Audio sound manager. Sounds are synthesized (no asset files)
// so the bundle stays small. All audio is gated behind a user gesture.

let ctx = null
let enabled = false

export function isAudioEnabled() {
  return enabled
}

export function setAudioEnabled(value) {
  enabled = Boolean(value)
  if (enabled && !ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
    } catch {
      ctx = null
      enabled = false
    }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume()
}

export function playTone({ freq = 440, duration = 0.08, type = 'sine', gain = 0.06, slide = 0 } = {}) {
  if (!enabled || !ctx) return
  try {
    const osc = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), ctx.currentTime + duration)
    g.gain.setValueAtTime(gain, ctx.currentTime)
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration)
    osc.connect(g).connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + duration)
  } catch {
    // ignore
  }
}

export const sounds = {
  hover: () => playTone({ freq: 880, duration: 0.05, type: 'triangle', gain: 0.04 }),
  click: () => playTone({ freq: 660, duration: 0.07, type: 'square', gain: 0.05, slide: -120 }),
  success: () => {
    playTone({ freq: 523, duration: 0.09, type: 'sine', gain: 0.06 })
    setTimeout(() => playTone({ freq: 784, duration: 0.12, type: 'sine', gain: 0.06 }), 90)
  },
  transition: () => playTone({ freq: 330, duration: 0.12, type: 'sawtooth', gain: 0.03, slide: 220 }),
}