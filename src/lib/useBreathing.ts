'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { BREATH_MS, breathPhase, msUntilNextPhase, nextBreathAt, type BreathPhase } from './breath'
import {
  EMPTY_ROOM,
  enterRoom,
  getRoom,
  startBreathing,
  stopBreathing,
  subscribeToRoom,
} from './breathingRoom'

/** Who is in the breathing room. Pass present to be counted as someone in it. */
export const useBreathingRoom = ({ present = false } = {}) => {
  const room = useSyncExternalStore(subscribeToRoom, getRoom, () => EMPTY_ROOM)
  useEffect(() => (present ? enterRoom() : undefined), [present])
  return room
}

/** The phase everyone is in right now. */
export const useBreathPhase = (): BreathPhase => {
  const [phase, setPhase] = useState<BreathPhase>('exhale')
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const follow = () => {
      const now = Date.now()
      setPhase(breathPhase(now))
      timer = setTimeout(follow, msUntilNextPhase(now) + 5)
    }
    follow()
    return () => clearTimeout(timer)
  }, [])
  return phase
}

/**
 * Three breaths on the shared clock, announced to the room while they last.
 * breath is 0 while waiting for the next inhale, then 1 to 3.
 */
export const useThreeBreaths = (onDone?: () => void) => {
  const [breath, setBreath] = useState<number | null>(null)
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([])
  const done = useRef(onDone)
  done.current = onDone

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    stopBreathing()
    setBreath(null)
  }, [])

  const start = useCallback(() => {
    if (timers.current.length) return
    const now = Date.now()
    const first = nextBreathAt(now) - now
    setBreath(0)
    startBreathing()
    timers.current = [1, 2, 3].map((n) =>
      setTimeout(() => setBreath(n), first + (n - 1) * BREATH_MS)
    )
    timers.current.push(
      setTimeout(() => {
        stop()
        done.current?.()
      }, first + 3 * BREATH_MS)
    )
  }, [stop])

  useEffect(
    () => () => {
      if (timers.current.length) {
        timers.current.forEach(clearTimeout)
        timers.current = []
        stopBreathing()
      }
    },
    []
  )

  return { breath, start, stop }
}
