// One breath for everyone: 4s in, 6s out, read from the wall clock.
// Any two devices whose clocks agree are breathing together, with nothing sent between them.

export const INHALE_MS = 4000
export const EXHALE_MS = 6000
export const BREATH_MS = INHALE_MS + EXHALE_MS

export type BreathPhase = 'inhale' | 'exhale'

export const breathPhase = (now: number): BreathPhase =>
  now % BREATH_MS < INHALE_MS ? 'inhale' : 'exhale'

/** 0 when empty, 1 when full. */
export const breathLevel = (now: number): number => {
  const t = now % BREATH_MS
  return t < INHALE_MS
    ? (1 - Math.cos((Math.PI * t) / INHALE_MS)) / 2
    : (1 + Math.cos((Math.PI * (t - INHALE_MS)) / EXHALE_MS)) / 2
}

export const msUntilNextPhase = (now: number): number => {
  const t = now % BREATH_MS
  return t < INHALE_MS ? INHALE_MS - t : BREATH_MS - t
}

/** Start of the next inhale. */
export const nextBreathAt = (now: number): number => now - (now % BREATH_MS) + BREATH_MS
