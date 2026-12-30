'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Map as MapIcon, SlidersHorizontal, X } from 'lucide-react'
import ComfortPanel from '@/components/ComfortPanel'
import Mark from '@/components/Mark'
import WorldMap from '@/components/WorldMap'
import { setWorld } from '@/world/store'

// The most visited places. The Map and the foot of every page hold all of them.
const LINKS = [
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/preparing', label: 'Preparing' },
  { href: '/venues', label: 'Venues' },
  { href: '/global-calendar', label: 'Calendar' },
  { href: '/blog', label: 'Field Notes' },
]

export default function Navigation() {
  const [night, setNight] = useState(true)
  const [moved, setMoved] = useState(false)
  const [open, setOpen] = useState(false)
  const [comfort, setComfortOpen] = useState(false)
  const comfortBox = useRef<HTMLDivElement>(null)
  const path = (usePathname() || '/').replace(/\/$/, '') || '/'
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  // Light words over the night, dark words over paper
  useEffect(() => {
    let queued = 0
    const look = () => {
      queued = 0
      const windows = document.querySelectorAll('[data-window]')
      let over = false
      for (let i = 0; i < windows.length; i++) {
        const box = windows[i].getBoundingClientRect()
        if (box.top <= 40 && box.bottom >= 40) over = true
      }
      setNight(over)
      setMoved(window.scrollY > 24)
    }
    const queue = () => {
      if (!queued) queued = requestAnimationFrame(look)
    }
    look()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(queued)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [path])

  const close = useCallback(() => {
    setOpen(false)
    setWorld({ above: false })
    button.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return
    setWorld({ above: true })
    document.body.dataset.map = 'open'
    panel.current?.focus()
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      delete document.body.dataset.map
      window.removeEventListener('keydown', onKey)
    }
  }, [open, close])

  // Comfort closes with Escape, or by pressing anywhere else
  useEffect(() => {
    if (!comfort) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setComfortOpen(false)
      comfortBox.current?.querySelector('button')?.focus()
    }
    const onPress = (event: PointerEvent) => {
      if (!comfortBox.current?.contains(event.target as Node)) setComfortOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPress)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPress)
    }
  }, [comfort])

  const light = night || open
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to the words</a>
      <nav aria-label="Main navigation" className={`site-nav ${light ? 'site-nav-night' : 'site-nav-paper'} ${moved && !open ? 'site-nav-solid' : ''}`}>
        <div className="mx-auto flex max-w-[96rem] items-center justify-between px-4 sm:px-6 lg:px-10 py-3">
          <Link href="/" className="flex items-center gap-3 min-h-[44px]" aria-label="Three Days Off, home">
            <Mark />
            <span className="hidden min-[480px]:inline font-bold tracking-tight">Three Days Off</span>
          </Link>
          <div className="hidden min-[1080px]:flex items-center gap-7">
            {!open &&
              LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={path === link.href ? 'page' : undefined}
                  className="site-link text-[0.95rem] font-medium"
                >
                  {link.label}
                </Link>
              ))}
          </div>
          <div className="flex items-center gap-2">
            <div ref={comfortBox} className="relative">
              <button type="button" onClick={() => setComfortOpen(!comfort)} aria-expanded={comfort} aria-controls="comfort" className="nav-pill">
                <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
                <span>Comfort</span>
              </button>
              {/* Stays in the page while closed, so reading aloud can carry on */}
              <div id="comfort" hidden={!comfort} className="comfort-panel">
                <ComfortPanel />
              </div>
            </div>
            <button
              ref={button}
              type="button"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls="site-map"
              className="nav-pill"
            >
              {open ? <X className="w-5 h-5" aria-hidden="true" /> : <MapIcon className="w-5 h-5" aria-hidden="true" />}
              <span>{open ? 'Close' : 'Map'}</span>
            </button>
          </div>
        </div>
      </nav>
      {open && (
        <div
          id="site-map"
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Map of the site"
          tabIndex={-1}
          className="site-map"
          onClick={(event) => {
            // Choosing where we already are simply brings us back down
            const link = (event.target as HTMLElement).closest('a')
            if (link && link.getAttribute('href')?.replace(/\/$/, '') === path.replace(/\/$/, '')) close()
          }}
        >
          <WorldMap />
        </div>
      )}
    </>
  )
}
