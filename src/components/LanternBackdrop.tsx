'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { openWindow } from '@/lib/lanternWorld'

/** Light from the lantern world, seen through the page as if it were a paper shade. */
export default function LanternBackdrop() {
  // The Lantern covers the whole screen, for days, on old phones. Draw nothing behind it.
  const covered = (usePathname() || '').startsWith('/lantern')
  return covered ? null : <Paper />
}

function Paper() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const close = canvas.current && openWindow(canvas.current, { scene: 'paper' })
    if (canvas.current && !close) canvas.current.style.visibility = 'hidden'
    return () => close?.()
  }, [])
  return <canvas ref={canvas} aria-hidden="true" className="fixed inset-0 w-full h-full -z-10 pointer-events-none" />
}
