import type { RealtimeChannel } from '@supabase/supabase-js'

// The breathing room: anonymous, live, and gone when you leave. Nothing is stored.
//
// Two things are kept apart on purpose:
//   present   - someone has the homepage open
//   breathing - someone chose to take three breaths, just now
// A Lantern only listens. It is never "someone" by itself, or two Lanterns in
// empty rooms would light each other forever.

export type RoomStatus = 'connecting' | 'connected' | 'unavailable'

export interface RoomPerson {
  id: string
  type: 'individual' | 'venue'
  x: number
  amplitude: number
  joinedAt: Date
  breathing: boolean
  isMe: boolean
}

export interface RoomSnapshot {
  status: RoomStatus
  people: RoomPerson[]
}

// Three breaths take at most 40s including the wait for the next inhale.
// Past this, a breath left behind by a dropped connection no longer counts.
const BREATH_EXPIRES_MS = 45000
const MAX_PEOPLE = 300

export const EMPTY_ROOM: RoomSnapshot = { status: 'connecting', people: [] }

const newId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`

let snapshot = EMPTY_ROOM
let channel: RealtimeChannel | null = null
let opening = false
let tracked = false
let presentCount = 0
let breathingId: string | null = null
let me: { id: string; x: number; amplitude: number; joined_at: string } | null = null
let firstSeen: Record<string, number> = {}
let expiryTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined
const listeners: Array<() => void> = []

const publish = (next: RoomSnapshot) => {
  snapshot = next
  listeners.slice().forEach((listener) => listener())
}

// Anyone can join the room, so nothing they send is trusted.
const between = (value: unknown, min: number, max: number, fallback: number) =>
  typeof value === 'number' && isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback

const readRoom = () => {
  if (!channel || snapshot.status !== 'connected') return
  const now = Date.now()
  const seen: Record<string, number> = {}
  const state = channel.presenceState() as Record<string, Array<Record<string, unknown>>>
  let nextExpiry = Infinity

  const people = Object.keys(state)
    .slice(0, MAX_PEOPLE)
    .map((key): RoomPerson => {
      const metas = state[key]
      const meta = metas[metas.length - 1] || {}
      let breathing = false
      if (typeof meta.breathing === 'string') {
        const breath = `${key}:${meta.breathing.slice(0, 64)}`
        seen[breath] = firstSeen[breath] || now
        const left = seen[breath] + BREATH_EXPIRES_MS - now
        breathing = left > 0
        if (breathing) nextExpiry = Math.min(nextExpiry, left)
      }
      const joined = new Date(typeof meta.joined_at === 'string' ? meta.joined_at : now)
      return {
        id: key,
        type: meta.type === 'venue' ? 'venue' : 'individual',
        x: between(meta.x, 0, 100, 50),
        amplitude: between(meta.amplitude, 0, 1, 0.7),
        joinedAt: isNaN(joined.getTime()) ? new Date(now) : joined,
        breathing,
        isMe: !!me && key === me.id,
      }
    })
    .sort((a, b) => a.joinedAt.getTime() - b.joinedAt.getTime())

  firstSeen = seen
  clearTimeout(expiryTimer)
  if (nextExpiry < Infinity) expiryTimer = setTimeout(readRoom, nextExpiry + 50)
  publish({ status: 'connected', people })
}

const announce = () => {
  if (!channel || !me || snapshot.status !== 'connected') return
  if (presentCount > 0 || breathingId) {
    tracked = true
    channel.track({ ...me, type: 'individual', breathing: breathingId }).catch(() => {})
  } else if (tracked) {
    tracked = false
    channel.untrack().catch(() => {})
  }
}

// When we cannot know who is here, we say no one is.
const lose = () => {
  tracked = false
  clearTimeout(expiryTimer)
  publish({ status: 'unavailable', people: [] })
}

const goOffline = () => lose()
const comeOnline = () => {
  // A brief blip can leave the channel joined; a longer one rejoins by itself.
  if (channel && channel.state === 'joined') {
    publish({ status: 'connected', people: [] })
    readRoom()
    announce()
  }
}

const open = async () => {
  if (channel || opening) return
  opening = true
  try {
    const { supabase } = await import('./supabase')
    if (!listeners.length) return
    if (!supabase) return lose()

    me = me || {
      id: newId(),
      x: Math.random() * 100,
      amplitude: 0.5 + Math.random() * 0.5,
      joined_at: new Date().toISOString(),
    }
    const room = supabase.channel('breathing-room', { config: { presence: { key: me.id } } })
    channel = room
    room
      .on('presence', { event: 'sync' }, () => {
        if (channel === room) readRoom()
      })
      .subscribe((status) => {
        if (channel !== room) return
        if (status === 'SUBSCRIBED') {
          publish({ status: 'connected', people: [] })
          announce()
        } else {
          lose()
        }
      })
    window.addEventListener('offline', goOffline)
    window.addEventListener('online', comeOnline)
  } catch {
    lose()
  } finally {
    opening = false
  }
}

const close = () => {
  const room = channel
  channel = null
  tracked = false
  firstSeen = {}
  clearTimeout(expiryTimer)
  window.removeEventListener('offline', goOffline)
  window.removeEventListener('online', comeOnline)
  snapshot = EMPTY_ROOM
  if (room) import('./supabase').then(({ supabase }) => supabase?.removeChannel(room))
}

export const getRoom = () => snapshot

export const subscribeToRoom = (listener: () => void) => {
  listeners.push(listener)
  clearTimeout(closeTimer)
  open()
  return () => {
    listeners.splice(listeners.indexOf(listener), 1)
    // Wait a moment: moving between pages should not leave and rejoin the room.
    if (!listeners.length) closeTimer = setTimeout(() => !listeners.length && close(), 1000)
  }
}

/** Count this visitor as present until the returned function is called. */
export const enterRoom = () => {
  presentCount += 1
  announce()
  return () => {
    presentCount -= 1
    announce()
  }
}

export const startBreathing = () => {
  breathingId = newId()
  announce()
}

export const stopBreathing = () => {
  if (!breathingId) return
  breathingId = null
  announce()
}
