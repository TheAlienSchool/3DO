// What the page and the lantern world tell each other. Kept free of three.js,
// so pages stay light and the world can arrive a moment later.

export interface WorldState {
  /** The candle has been lit on this visit. */
  lit: boolean
  /** How far the candle has caught while it is being held, 0 to 1. */
  warmth: number
  /** Where we are in the homepage journey, in chapters. Null on other pages. */
  chapter: number | null
  /** The map is open, so we look from above. */
  above: boolean
  /** How many people are in the breathing room, and whether someone is taking three breaths. */
  people: number
  warm: boolean
  sound: boolean
  /** Set when this device can draw the world. */
  ready: boolean
}

let state: WorldState = { lit: false, warmth: 0, chapter: null, above: false, people: 0, warm: false, sound: false, ready: false }
const listeners: Array<() => void> = []

export const getWorld = () => state
export const setWorld = (next: Partial<WorldState>) => {
  state = { ...state, ...next }
  listeners.slice().forEach((listener) => listener())
}
export const subscribeToWorld = (listener: () => void) => {
  listeners.push(listener)
  return () => {
    listeners.splice(listeners.indexOf(listener), 1)
  }
}
