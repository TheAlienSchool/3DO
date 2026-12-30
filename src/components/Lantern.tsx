'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { breathLevel } from '@/lib/breath'
import { createEmberLight } from '@/lib/emberLight'
import { useBreathingRoom, useBreathPhase, useThreeBreaths } from '@/lib/useBreathing'

const EMBER = 0.28

const Lantern = () => {
  const [on, setOn] = useState(false)
  return on ? <Light onExit={() => setOn(false)} /> : <Unlit onLight={() => setOn(true)} />
}

const Unlit = ({ onLight }: { onLight: () => void }) => {
  const light = () => {
    // Needs the tap itself. Phones that refuse full screen still work without it.
    document.documentElement.requestFullscreen?.().catch(() => {})
    onLight()
  }

  return (
    <main id="main-content" className="min-h-screen bg-[#10272c] text-warm-cream">
      <div className="max-w-2xl mx-auto px-6 py-12 md:py-20">
        <Link href="/" className="inline-block py-3 text-warm-cream/80 underline underline-offset-4">
          Three Days Off
        </Link>
        <h1 className="text-5xl font-bold tracking-tight mt-8 mb-6">The Lantern</h1>
        <p className="text-xl leading-relaxed mb-4">
          Open this page on a phone you no longer use. It rests as an ember. When a stranger somewhere
          stops to take three breaths, it glows and breathes with them.
        </p>
        <p className="text-lg leading-relaxed text-warm-cream/80 mb-8">
          Keep it for three days, then give it to someone carrying something heavy.
        </p>
        <button
          onClick={light}
          className="min-h-[52px] px-8 rounded-full bg-[#fffedb] text-deep-brown text-lg font-semibold focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#f9e6a0]"
        >
          Light the Lantern
        </button>

        <h2 className="text-2xl font-bold mt-16 mb-3">Make its shade</h2>
        <p className="leading-relaxed mb-6">
          Fold an A4 sheet into four 70 mm sides, tuck the last 17 mm in as a tab, and stand the phone
          inside, corner to corner. Paper is only one way. Use what your place has.
        </p>
        <svg
          viewBox="0 0 640 330"
          role="img"
          aria-label="An A4 sheet, 297 by 210 millimetres, folded at 70, 140, 210 and 280 millimetres"
          className="w-full h-auto"
        >
          <path d="M22 13h594v304H22z" fill="#fffedb" />
          <path d="M582 13h34v304h-34z" fill="#c9d8c6" />
          <path d="M162 13v304M302 13v304M442 13v304M582 13v304" stroke="#2c1810" strokeWidth="2" strokeDasharray="9 8" />
          <g fill="#2c1810" fontSize="24" textAnchor="middle">
            <text x="92" y="173">70 mm</text>
            <text x="232" y="173">70 mm</text>
            <text x="372" y="173">70 mm</text>
            <text x="512" y="173">70 mm</text>
            <text transform="rotate(-90 607 165)" x="607" y="165" fontSize="20">tab 17 mm</text>
          </g>
        </svg>

        <h2 className="text-2xl font-bold mt-12 mb-3">Keep it safe and honest</h2>
        <ul className="space-y-3 leading-relaxed list-disc pl-5">
          <li>Leave the top open and stand it on a hard surface. Never use a phone with a swollen, damaged or hot battery.</li>
          <li>It keeps no names, places or history. While you take three breaths, others see only that someone is here.</li>
          <li>No one is watching this light. It is company, not medical care or crisis support. If you are in danger, contact local emergency services.</li>
        </ul>
      </div>
    </main>
  )
}

const Light = ({ onExit }: { onExit: () => void }) => {
  const room = useBreathingRoom()
  const phase = useBreathPhase()
  const { breath, start, stop } = useThreeBreaths()
  const [showing, setShowing] = useState(true)
  const canvas = useRef<HTMLCanvasElement>(null)
  const plain = useRef<HTMLDivElement>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>()

  const others = room.people.filter((person) => person.breathing && !person.isMe).length
  const lit = others > 0 || breath !== null
  const litRef = useRef(lit)
  litRef.current = lit

  const show = useCallback(() => {
    setShowing(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setShowing(false), 8000)
  }, [])

  useEffect(() => {
    show()
    window.addEventListener('keydown', show)
    return () => {
      clearTimeout(hideTimer.current)
      window.removeEventListener('keydown', show)
    }
  }, [show])

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let paint = canvas.current && createEmberLight(canvas.current)
    let frame = 0
    let leaning = 0
    let warmth = 0 // 0 is an ember, 1 is fully with someone
    let last = Date.now()

    // Without WebGL, or if the phone takes it away, a plain gradient stands in.
    const usePlain = () => {
      paint = null
      if (canvas.current) canvas.current.style.display = 'none'
    }
    if (!paint) usePlain()
    const surface = canvas.current
    surface?.addEventListener('webglcontextlost', usePlain)

    const draw = () => {
      const now = Date.now()
      // Followed twice, so the light eases in as gently as it eases out
      const step = 1 - Math.exp(-(now - last) / 1000)
      leaning += ((litRef.current ? 1 : 0) - leaning) * step
      warmth += (leaning - warmth) * step
      last = now
      const full = 0.45 + 0.55 * (still ? 0.6 : breathLevel(now))
      const level = EMBER + (full - EMBER) * warmth
      if (paint) paint(level)
      else if (plain.current) plain.current.style.opacity = String(level * level + 0.08)
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(frame)
      surface?.removeEventListener('webglcontextlost', usePlain)
    }
  }, [])

  useEffect(() => {
    let lock: { release: () => Promise<void> } | null = null
    let gone = false
    const stayAwake = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const next = await (navigator as any).wakeLock?.request('screen')
        if (gone) next?.release()
        else lock = next
      } catch {
        // Older phones: the screen has to be set to stay on by hand.
      }
    }
    stayAwake()
    document.addEventListener('visibilitychange', stayAwake)
    return () => {
      gone = true
      document.removeEventListener('visibilitychange', stayAwake)
      lock?.release().catch(() => {})
    }
  }, [])

  const exit = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    onExit()
  }

  const message =
    breath !== null
      ? breath === 0
        ? 'Settle in. The next breath is coming.'
        : `${phase === 'inhale' ? 'Breathe in' : 'Breathe out'}. Breath ${breath} of 3.`
      : room.status === 'connecting'
        ? 'Finding the room.'
        : room.status === 'unavailable'
          ? 'Not connected. It stays an ember until it is.'
          : others === 0
            ? 'No one is breathing here right now. You can be first.'
            : others === 1
              ? 'Someone is here, breathing with you.'
              : `${others} people are here, breathing with you.`

  const visible = showing || breath !== null

  return (
    <main
      id="main-content"
      onClick={show}
      data-lit={lit}
      data-status={room.status}
      className="fixed inset-0 z-50 bg-[#1b0f06] flex items-end justify-center overflow-hidden"
    >
      <h1 className="sr-only">The Lantern</h1>
      <div
        ref={plain}
        className="absolute inset-0"
        style={{ opacity: 0.16, background: 'radial-gradient(circle at 50% 50%, #fff1b8, #fbd878 60%, #e9b050)' }}
      />
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 w-full h-full" />
      <div
        className={`relative m-6 p-6 w-full max-w-sm rounded-2xl bg-deep-brown text-warm-cream text-center transition-opacity duration-1000 focus-within:opacity-100 ${
          visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <p role="status" className="text-lg leading-snug mb-5 min-h-[2.75em]">{message}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={breath === null ? start : stop}
            className="min-h-[48px] px-5 rounded-full bg-[#fffedb] text-deep-brown font-semibold"
          >
            {breath === null ? 'Take three breaths' : 'Stop'}
          </button>
          <button onClick={exit} className="min-h-[48px] px-5 rounded-full border border-warm-cream/60">
            Put it out
          </button>
        </div>
      </div>
    </main>
  )
}

export default Lantern
