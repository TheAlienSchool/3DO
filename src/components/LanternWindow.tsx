'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { openWindow, type Scene } from '@/lib/lanternWorld'

type Shape = 'pane' | 'door' | 'river' | 'ring' | 'moon' | 'stones' | 'book' | 'days'

interface LanternWindowProps {
  shape?: Shape
  scene?: Exclude<Scene, 'paper'>
  place?: number
  behindText?: boolean
  className?: string
}

/** An opening in the page, onto the lantern world. Decorative: put any words beside it. */
export default function LanternWindow({
  shape = 'pane',
  scene = 'hills',
  place = 0,
  behindText = false,
  className = '',
}: LanternWindowProps) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const close = canvas.current && openWindow(canvas.current, { scene, place, behindText })
    if (canvas.current && !close) canvas.current.style.visibility = 'hidden'
    return () => close?.()
  }, [scene, place, behindText])

  return (
    <span aria-hidden="true" className={`lantern-window lantern-${shape} ${className}`}>
      <canvas ref={canvas} />
    </span>
  )
}

/** A window that leads to the Lantern itself. */
export function LanternDoor({ shape, place }: { shape: Shape; place: number }) {
  return (
    <Link href="/lantern" aria-label="Open the Lantern" className={`lantern-link lantern-link-${shape}`}>
      <LanternWindow shape={shape} place={place} />
    </Link>
  )
}
