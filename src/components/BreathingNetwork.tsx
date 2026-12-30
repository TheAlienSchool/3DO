'use client'

import { useEffect, type ReactNode } from 'react'
import { useBreathingRoom, useBreathPhase, useThreeBreaths } from '@/lib/useBreathing'
import { setWorld } from '@/world/store'

const ago = (date: Date) => {
  const minutes = Math.floor((Date.now() - date.getTime()) / 60000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes} min ago`
  return `${Math.floor(minutes / 60)} h ago`
}

/** Grows for four seconds and settles for six, with everyone. */
export const BreathCue = () => {
  const phase = useBreathPhase()
  const inhale = phase === 'inhale'
  return (
    <p className="flex items-center gap-4 text-lg font-medium text-current">
      <span aria-hidden="true" className="flex w-11 h-11 shrink-0 items-center justify-center rounded-full border border-current">
        <span
          className="w-9 h-9 rounded-full bg-[#f3b356] ease-in-out"
          style={{
            transform: `scale(${inhale ? 1 : 0.4})`,
            transitionProperty: 'transform',
            transitionDuration: inhale ? '4s' : '6s',
          }}
        />
      </span>
      {/* Both cues hold the space, so the row never changes width */}
      <span className="grid text-left">
        <span className={`[grid-area:1/1] ${inhale ? '' : 'invisible'}`}>Breathe in</span>
        <span className={`[grid-area:1/1] ${inhale ? 'invisible' : ''}`}>Breathe out</span>
      </span>
    </p>
  )
}

/** The live breathing room. In the world behind these words, each lantern by the flame is someone here now. */
export default function BreathingNetwork() {
  const { status, people } = useBreathingRoom({ present: true })
  const count = people.length
  const newest = people[count - 1]
  const warm = people.some((person) => person.breathing)
  useEffect(() => setWorld({ people: count, warm }), [count, warm])
  useEffect(() => () => setWorld({ people: 0, warm: false }), [])

  return (
    <div className="w-full max-w-2xl">
      <div className="flex flex-wrap items-center justify-start gap-x-8 gap-y-4">
        <div className="min-h-[3.75rem]">
          <p className="text-lg text-current">
            {status === 'connecting' ? (
              'Finding the room'
            ) : status === 'unavailable' ? (
              'The live room is resting. The breath is still shared.'
            ) : (
              <>
                <strong className="text-2xl font-bold tabular-nums">{count}</strong>{' '}
                {count === 1 ? 'person' : 'people'} preparing now
              </>
            )}
          </p>
          {newest && (
            <p className="text-base text-current opacity-90">
              {count === 1 ? 'This lantern is yours' : `One lantern is yours. Newest: ${ago(newest.joinedAt)}`}
            </p>
          )}
        </div>
        <BreathCue />
      </div>
    </div>
  )
}

/** Three breaths first, then onward. They are announced to the room, so they light Lanterns. */
export function JoinBreathingButton({
  onJoin,
  children,
  className = '',
}: {
  onJoin: () => void
  children: ReactNode
  className?: string
}) {
  const { breath, start, stop } = useThreeBreaths(onJoin)

  if (breath === null) {
    return (
      <button type="button" onClick={start} className={`btn-light ${className}`}>
        <span>{children}</span>
      </button>
    )
  }
  return (
    <div className={`flex flex-col items-start gap-4 p-6 rounded-2xl border border-current ${className}`}>
      <p role="status" className="text-current">
        {breath === 0 ? 'Settle in. The next breath is coming.' : `Breath ${breath} of 3`}
      </p>
      <BreathCue />
      <div className="flex gap-6">
        <button type="button" onClick={() => { stop(); onJoin() }} className="min-h-[44px] underline underline-offset-4 text-current">
          Skip ahead
        </button>
        <button type="button" onClick={stop} className="min-h-[44px] underline underline-offset-4 text-current">
          Stop
        </button>
      </div>
    </div>
  )
}
