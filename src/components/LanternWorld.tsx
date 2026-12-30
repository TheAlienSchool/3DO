'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { setWorld } from '@/world/store'
import { placeOf } from '@/world/places'
import { useComfort } from '@/lib/comfort'
import { chime, setChord } from '@/world/sound'
import type { World } from '@/world/engine'

const clean = (path: string | null) => (path || '/').replace(/\/$/, '') || '/'

/** One world behind every page. It stays while pages change, so moving between them is a journey. */
export default function LanternWorld() {
  const path = clean(usePathname())
  // Some of us prefer a plain page. And the Lantern covers the whole screen, for days, on old phones. Draw nothing behind it.
  const { scene } = useComfort()
  const covered = path === '/lantern' || scene === 'plain'
  const canvas = useRef<HTMLCanvasElement>(null)
  const world = useRef<World | null>(null)
  const latest = useRef(path)
  latest.current = path

  useEffect(() => {
    if (covered || world.current) return
    let left = false
    // Words first. The world arrives once the page has settled.
    const begin = () =>
      import('@/world/engine').then(({ createWorld }) => {
        if (left || world.current || !canvas.current) return
        world.current = createWorld(canvas.current)
        if (!world.current) return
        world.current.go(latest.current)
        setWorld({ ready: true })
      })
    const soon = window.setTimeout(begin, 60)
    return () => {
      left = true
      clearTimeout(soon)
    }
  }, [covered])

  useEffect(
    () => () => {
      world.current?.stop()
      world.current = null
      setWorld({ ready: false })
    },
    []
  )

  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setWorld({ above: false })
    if (covered) return
    world.current?.go(path)
    const place = placeOf(path)
    setChord(place < 0 ? 0 : 1 + (place % 5))
    chime(place < 0 ? 0 : place, 0.8)
  }, [path, covered])

  return (
    <div aria-hidden="true" className="world" hidden={covered}>
      <canvas ref={canvas} />
    </div>
  )
}

