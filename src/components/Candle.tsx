'use client'

import { useEffect, useRef, useState } from 'react'
import { INHALE_MS } from '@/lib/breath'
import { getWorld, setWorld } from '@/world/store'
import { chime } from '@/world/sound'
import { useWorld } from '@/world/useWorld'
import { toggleSound } from '@/world/toggleSound'

const RING = 2 * Math.PI * 34

/** Hold for one breath in, and the candle catches. */
export default function Candle() {
  const lit = useWorld((state) => state.lit)
  const sound = useWorld((state) => state.sound)
  const [holding, setHolding] = useState(false)
  const ring = useRef<SVGCircleElement>(null)
  const held = useRef(false)

  const light = () => {
    held.current = false
    setHolding(false)
    setWorld({ lit: true, warmth: 1 })
    chime(0, 1.3)
    setTimeout(() => chime(3), 420)
  }

  useEffect(() => {
    if (lit) return
    let frame = 0
    let last = performance.now()
    let warmth = getWorld().warmth
    const tick = (now: number) => {
      const step = (now - last) / INHALE_MS
      last = now
      warmth = Math.max(0, Math.min(1, warmth + (held.current ? step : -step * 1.6)))
      if (ring.current) ring.current.style.strokeDashoffset = String(RING * (1 - warmth))
      if (warmth !== getWorld().warmth) setWorld({ warmth })
      if (warmth >= 1) return light()
      if (held.current || warmth > 0) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [holding, lit])

  const hold = () => {
    held.current = true
    setHolding(true)
  }
  const release = () => {
    held.current = false
    setHolding(false)
  }

  if (lit)
    return (
      <div className="candle-said">
        <p role="status" className="text-xl font-medium text-[#fffedb]">It is lit :: one breath did that.</p>
        <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href="#pause" className="btn-light">Follow the light</a>
          {!sound && (
            <button type="button" onClick={toggleSound} className="quiet-link">Bring the sound in</button>
          )}
        </p>
      </div>
    )

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <button
        type="button"
        className="candle-hold"
        aria-describedby="candle-how"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId)
          hold()
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onContextMenu={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          if (event.key !== ' ' && event.key !== 'Enter') return
          event.preventDefault()
          if (!event.repeat) hold()
        }}
        onKeyUp={release}
        onBlur={release}
        // Screen readers send a click with no press before it
        onClick={(event) => event.detail === 0 && light()}
      >
        <svg viewBox="0 0 76 76" className="w-[4.75rem] h-[4.75rem] shrink-0" aria-hidden="true">
          <circle cx="38" cy="38" r="34" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" />
          <circle ref={ring} cx="38" cy="38" r="34" fill="none" stroke="#fffedb" strokeWidth="3" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING} transform="rotate(-90 38 38)" />
          <path d="M38 22c5.4 7.4 8.4 11.6 8.4 17A8.4 8.4 0 0 1 38 47.6 8.4 8.4 0 0 1 29.6 39c0-5.4 3-9.6 8.4-17z" fill="#f3b356" />
          <path d="M38 52v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span className="text-left">
          <span className="block text-lg font-semibold">{holding ? 'Breathe in' : 'Hold to light the candle'}</span>
          <span id="candle-how" className="block text-base text-warm-cream/85">{holding ? 'Stay with it' : 'One breath in, four seconds'}</span>
        </span>
      </button>
      <button type="button" onClick={light} className="quiet-link">Light it with one tap</button>
    </div>
  )
}
