// The sound of the place, made live in the browser. No recordings.
// A low chord opens as we breathe in and settles as we breathe out.

import { breathLevel } from '@/lib/breath'

const D = 73.42
/** Warm, open chords: one for each day, one for the hills and one for home. */
const CHORDS = [
  [1, 1.5, 2, 3], // arrive
  [1, 1.5, 2, 2.4], // pause: low and close
  [1, 1.5, 2.25, 3], // breathe: suspended
  [1, 1.5, 2.5, 3.75], // observe: open and bright
  [1, 2, 2.5, 3.375], // shine
  [1, 1.5, 2.25, 3.375], // map
  [1, 1.5, 2, 2.5], // keep
]
const STEPS = [4, 4.5, 5, 6, 6.75, 8, 9, 10, 12]

interface Voice { a: OscillatorNode; b: OscillatorNode; level: GainNode }

let context: AudioContext | null = null
let master: GainNode
let wet: ConvolverNode
let tone: BiquadFilterNode
let air: GainNode
let noise: AudioBuffer
let voices: Voice[] = []
let timer: ReturnType<typeof setInterval> | null = null

const build = () => {
  const ctx = new AudioContext()
  context = ctx
  master = ctx.createGain()
  master.gain.value = 0
  const limit = ctx.createDynamicsCompressor()
  master.connect(limit).connect(ctx.destination)

  noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
  const grains = noise.getChannelData(0)
  for (let i = 0; i < grains.length; i++) grains[i] = Math.random() * 2 - 1

  // A valley to sound in
  const tail = ctx.createBuffer(2, ctx.sampleRate * 4.5, ctx.sampleRate)
  for (let side = 0; side < 2; side++) {
    const data = tail.getChannelData(side)
    let soft = 0
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length
      soft += (Math.random() * 2 - 1 - soft) * (0.5 - 0.42 * t)
      data[i] = soft * Math.pow(1 - t, 3.2)
    }
  }
  wet = ctx.createConvolver()
  wet.buffer = tail
  const wetLevel = ctx.createGain()
  wetLevel.gain.value = 0.7
  wet.connect(wetLevel).connect(master)

  tone = ctx.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.value = 260
  tone.Q.value = 0.4
  tone.connect(master)
  tone.connect(wet)

  voices = CHORDS[0].map((ratio, i) => {
    const a = ctx.createOscillator()
    const b = ctx.createOscillator()
    const level = ctx.createGain()
    const pan = ctx.createStereoPanner()
    a.type = i ? 'triangle' : 'sine'
    b.type = 'sine'
    a.frequency.value = D * ratio
    b.frequency.value = D * ratio * 1.0032
    level.gain.value = [0.2, 0.1, 0.07, 0.045][i]
    pan.pan.value = [0, -0.35, 0.35, -0.1][i]
    a.connect(level)
    b.connect(level)
    level.connect(pan).connect(tone)
    a.start()
    b.start()
    return { a, b, level }
  })

  const wind = ctx.createBufferSource()
  wind.buffer = noise
  wind.loop = true
  const hush = ctx.createBiquadFilter()
  hush.type = 'bandpass'
  hush.frequency.value = 420
  hush.Q.value = 0.5
  air = ctx.createGain()
  air.gain.value = 0.004
  wind.connect(hush).connect(air).connect(master)
  wind.start()
}

/** A candle's small sounds */
const crackle = () => {
  if (!context) return
  const now = context.currentTime
  const pop = context.createBufferSource()
  pop.buffer = noise
  const shape = context.createBiquadFilter()
  shape.type = 'bandpass'
  shape.frequency.value = 1200 + Math.random() * 3200
  shape.Q.value = 3
  const level = context.createGain()
  level.gain.setValueAtTime(0.012 + 0.03 * Math.pow(Math.random(), 3), now)
  level.gain.exponentialRampToValueAtTime(0.0001, now + 0.02 + Math.random() * 0.05)
  pop.connect(shape).connect(level).connect(master)
  pop.start(now, Math.random() * 3, 0.1)
}

/** One soft struck note. step picks which, so each place has its own. */
export const chime = (step: number, loud = 1) => {
  if (!context || !timer) return
  const ctx = context
  const now = ctx.currentTime
  const root = D * STEPS[((step % STEPS.length) + STEPS.length) % STEPS.length]
  ;[[1, 0.05, 4.2], [2.01, 0.018, 2.6], [3.03, 0.008, 1.3]].forEach(([ratio, level, long]) => {
    const bell = ctx.createOscillator()
    const shape = ctx.createGain()
    bell.frequency.value = root * ratio
    shape.gain.setValueAtTime(0, now)
    shape.gain.linearRampToValueAtTime(level * loud, now + 0.03)
    shape.gain.exponentialRampToValueAtTime(0.0001, now + long)
    bell.connect(shape)
    shape.connect(wet)
    shape.connect(master)
    bell.start(now)
    bell.stop(now + long)
  })
}

export const setChord = (index: number) => {
  if (!context) return
  const chord = CHORDS[Math.max(0, Math.min(CHORDS.length - 1, index))]
  const now = context.currentTime
  voices.forEach((voice, i) => {
    voice.a.frequency.setTargetAtTime(D * chord[i], now, 0.9)
    voice.b.frequency.setTargetAtTime(D * chord[i] * 1.0032, now, 1.2)
  })
}

const rest = () => {
  if (!context) return
  if (document.hidden) context.suspend()
  else if (timer) context.resume()
}

/** Call from a tap or a key press, as browsers ask. */
export const startSound = (chord: number) => {
  if (timer) return
  if (!context) {
    build()
    document.addEventListener('visibilitychange', rest)
  }
  const ctx = context as AudioContext
  ctx.resume()
  setChord(chord)
  master.gain.cancelScheduledValues(ctx.currentTime)
  master.gain.setTargetAtTime(0.8, ctx.currentTime, 1.1)
  timer = setInterval(() => {
    const breath = breathLevel(Date.now())
    tone.frequency.setTargetAtTime(210 + 620 * breath, ctx.currentTime, 0.25)
    air.gain.setTargetAtTime(0.003 + 0.011 * (1 - breath), ctx.currentTime, 0.4)
    if (Math.random() < 0.16) crackle()
  }, 120)
}

export const stopSound = () => {
  if (!context || !timer) return
  clearInterval(timer)
  timer = null
  const ctx = context
  master.gain.setTargetAtTime(0, ctx.currentTime, 0.25)
  setTimeout(() => {
    if (!timer) ctx.suspend()
  }, 1500)
}
