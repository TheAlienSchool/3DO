import { useSyncExternalStore } from 'react'
import { getWorld, subscribeToWorld, type WorldState } from './store'

/** Reads one thing from the world. The component redraws only when that thing changes. */
export const useWorld = <T,>(pick: (state: WorldState) => T): T =>
  useSyncExternalStore(subscribeToWorld, () => pick(getWorld()), () => pick(getWorld()))
