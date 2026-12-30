'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import Candle from '@/components/Candle'
import Keepsake from '@/components/Keepsake'
import WorldMap from '@/components/WorldMap'
import BreathingNetwork, { BreathCue, JoinBreathingButton } from '@/components/BreathingNetwork'
import { EVENT } from '@/lib/event'
import { setWorld } from '@/world/store'
import { chime, setChord } from '@/world/sound'

const CHAPTERS = [
  { id: 'arrive', name: 'Arrive' },
  { id: 'pause', name: 'Pause' },
  { id: 'breathe', name: 'Breathe' },
  { id: 'observe', name: 'Observe' },
  { id: 'shine', name: 'Shine' },
  { id: 'map', name: 'Map' },
  { id: 'keep', name: 'Keep' },
]

function Chapter({ index, eyebrow, title, children, className = '' }: { index: number; eyebrow: string; title: string; children: ReactNode; className?: string }) {
  const { id } = CHAPTERS[index]
  return (
    <section id={id} data-window data-chapter className={`chapter ${className}`} aria-labelledby={`${id}-title`}>
      <div className="chapter-stage">
        <div className="chapter-words">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id}-title`} className="chapter-title">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  )
}

/** Three days in seven chapters. Scrolling walks us through; the lantern opens a shade at a time. */
export default function Journey() {
  const router = useRouter()
  const root = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState(0)

  useEffect(() => {
    let current = 0
    let queued = 0
    const read = () => {
      queued = 0
      const sections = root.current?.querySelectorAll<HTMLElement>('[data-chapter]')
      if (!sections || !sections.length) return
      const view = window.innerHeight
      let chapter = 0
      for (let i = 0; i < sections.length; i++) {
        const box = sections[i].getBoundingClientRect()
        // Rest while the words are still, travel while they change
        const travel = Math.min(box.height, view)
        const gone = view - box.bottom
        if (box.top <= 1) chapter = i + Math.min(1, Math.max(0, gone / travel))
      }
      chapter = Math.min(chapter, sections.length - 1)
      setWorld({ chapter })
      const nearest = Math.round(chapter)
      if (nearest !== current) {
        current = nearest
        setNow(nearest)
        setChord(nearest)
        chime(nearest, 0.8)
      }
    }
    // Words taller than the screen scroll all the way through before they rest
    const fit = () => {
      const stages = root.current?.querySelectorAll<HTMLElement>('.chapter-stage')
      stages?.forEach((stage) => {
        const over = Math.max(0, stage.offsetHeight - window.innerHeight)
        stage.style.top = `${-over}px`
        if (stage.parentElement) stage.parentElement.style.paddingBottom = `${over}px`
      })
    }
    const queue = () => {
      if (!queued) queued = requestAnimationFrame(read)
    }
    const watch = new ResizeObserver(() => {
      fit()
      queue()
    })
    root.current?.querySelectorAll('.chapter-stage').forEach((stage) => watch.observe(stage))
    fit()
    read()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(queued)
      watch.disconnect()
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      setWorld({ chapter: null })
    }
  }, [])

  return (
    <div ref={root} className="journey">
      <div aria-hidden="true" className="journey-shade" />

      <section id="arrive" data-window data-chapter className="chapter chapter-arrive">
        <div className="chapter-stage">
          <div className="chapter-words">
            <h1 className="arrive-title">
              Three Days Off <span>prepares us for what matters</span>
            </h1>
            <p className="mt-4 mb-6 md:mt-5 md:mb-8 max-w-xl text-lg md:text-xl leading-relaxed text-warm-cream/90">
              <span className="hidden sm:inline">A threesome with mind, body, and spirit. </span>
              Let both feet find the floor, let the shoulders settle, and begin with one breath.
            </p>
            <Candle />
            <p className="mt-5 md:mt-8 text-base text-[#f7c47a]">{EVENT.headline}</p>
          </div>
        </div>
      </section>

      <Chapter index={1} eyebrow="Day one :: Mind" title="Pause">
        <p>The unanswered email. The postponed conversation. The creative work waiting its turn. These are our stones.</p>
        <p>Today we set them down, and the light beneath them has room to rise.</p>
        <Link href="/how-it-works" className="quiet-link">Visit the stones</Link>
      </Chapter>

      <Chapter index={2} eyebrow="Day two :: Body" title="Breathe">
        <p>Four seconds in, six seconds out. Everyone here is on this same breath, wherever they are.</p>
        <div className="my-6"><BreathCue /></div>
        <p>Breath is the bridge between mind and spirit, and we already own it.</p>
        <Link href="/preparing" className="quiet-link">Follow the river</Link>
      </Chapter>

      <Chapter index={3} eyebrow="Day three :: Spirit" title="Observe">
        <p>With the noise set down, quieter things speak: a thought, a sensation, a meaning. We watch each one arrive and pass.</p>
        <p>This is where clarity comes from. It was here the whole time, waiting for the room to go still.</p>
        <Link href="/blog" className="quiet-link">Open the field notes</Link>
      </Chapter>

      <Chapter index={4} eyebrow="Lantern :: Lighthouse" title="One light gives others their bearings">
        <p>Our clarity becomes orientation for someone else. The small lanterns by the flame are the people here with us right now.</p>
        <div className="my-6"><BreathingNetwork /></div>
        <p>
          Our three breaths can light a stranger&apos;s room.{' '}
          <Link href="/lantern" className="underline underline-offset-4 hover:text-[#fffedb]">Meet the Lantern</Link>
        </p>
      </Chapter>

      <section id="map" data-window data-chapter className="chapter chapter-map" aria-labelledby="map-title">
        <div className="chapter-stage">
          <div className="map-head">
            <p className="eyebrow">Map :: Legend</p>
            <h2 id="map-title" className="chapter-title">Every page is a place</h2>
            <p>Each light below is somewhere to go. All of them face the same flame.</p>
          </div>
          <WorldMap />
        </div>
      </section>

      <Chapter index={6} eyebrow="After the third day :: Journal" title="What light are we carrying home?" className="chapter-keep">
        <Keepsake />
        <div className="mt-6 pt-6 border-t border-warm-cream/20">
          <JoinBreathingButton onJoin={() => router.push('/pledge')}>Begin Your Practice</JoinBreathingButton>
        </div>
      </Chapter>

      <nav aria-label="Chapters" className="rail">
        {CHAPTERS.map((chapter, i) => (
          <a key={chapter.id} href={`#${chapter.id}`} aria-current={i === now ? 'step' : undefined}>
            <span>{chapter.name}</span>
          </a>
        ))}
      </nav>
    </div>
  )
}
