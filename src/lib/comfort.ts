'use client'

import { useSyncExternalStore } from 'react'
import { COMFORT_KEY } from './comfortScript'

// How each of us likes this site: movement, scene, reading and size.
// Kept on this device only, and applied to <html> so the stylesheet can follow.

export interface Comfort {
  movement: 'moving' | 'still'
  scene: 'full' | 'soft' | 'plain'
  reading: 'standard' | 'easy'
  size: 'standard' | 'larger' | 'largest'
}
const START: Comfort = { movement: 'moving', scene: 'full', reading: 'standard', size: 'standard' }

let comfort = START
let loaded = false
const listeners: Array<() => void> = []

const load = () => {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  const own = document.documentElement.dataset
  // The small script in the page head has already read the saved choice
  comfort = {
    movement: own.movement === 'still' ? 'still' : 'moving',
    scene: own.scene === 'soft' || own.scene === 'plain' ? own.scene : 'full',
    reading: own.reading === 'easy' ? 'easy' : 'standard',
    size: own.size === 'larger' || own.size === 'largest' ? own.size : 'standard',
  }
}
export const getComfort = () => {
  load()
  return comfort
}
export const setComfort = (next: Partial<Comfort>) => {
  comfort = { ...getComfort(), ...next }
  Object.assign(document.documentElement.dataset, comfort)
  try {
    localStorage.setItem(COMFORT_KEY, JSON.stringify(comfort))
  } catch {
    // The choice still holds for this page
  }
  listeners.slice().forEach((listener) => listener())
  // Sizes just changed, so let everything measure again
  window.dispatchEvent(new Event('resize'))
}
const subscribe = (listener: () => void) => {
  listeners.push(listener)
  return () => {
    listeners.splice(listeners.indexOf(listener), 1)
  }
}
export const useComfort = () => useSyncExternalStore(subscribe, getComfort, () => START)
