'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { PLACE_LIST, placeOf } from '@/world/places'
import { useComfort } from '@/lib/comfort'
import { useWorld } from '@/world/useWorld'

const CENTRE = [
  { href: '/', name: 'The Flame', line: 'Home, where the light begins' },
  { href: '/lantern', name: 'The Lantern', line: 'A phone, a paper shade, a light for three days' },
]

/** The whole site as one landscape. Labels sit on the hills where there is room; a list serves everywhere else. */
export default function WorldMap() {
  const ready = useWorld((state) => state.ready)
  const { scene, size } = useComfort()
  const [wide, setWide] = useState(false)
  const here = placeOf(usePathname() || '/')
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px) and (min-height: 620px)')
    const check = () => setWide(query.matches)
    check()
    query.addEventListener('change', check)
    return () => query.removeEventListener('change', check)
  }, [])

  if (ready && wide && scene !== 'plain' && size !== 'largest')
    return (
      <ul className="absolute inset-0 list-none">
        <li>
          <Link data-place={-1} href="/" className="map-label map-centre">
            <strong>The Flame</strong>
            <span>Home, where the light begins</span>
          </Link>
        </li>
        {PLACE_LIST.map((place, i) => (
          <li key={place.href}>
            <Link data-place={i} href={place.href} className="map-label" aria-current={i === here ? 'true' : undefined}>
              <strong>{place.name}</strong>
              <span>{place.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    )

  return (
    <ul className="map-list">
      {[...CENTRE.map((c) => ({ ...c, pages: [] as Array<{ href: string; name: string }> })), ...PLACE_LIST].map((place) => (
        <li key={place.href}>
          <Link href={place.href} className="map-row">
            <strong>{place.name}</strong>
            <span>{place.line}</span>
          </Link>
          {place.pages.length > 0 && (
            <p className="flex flex-wrap gap-x-5 pl-0">
              {place.pages.map((page) => (
                <Link key={page.href} href={page.href} className="py-2 text-sm underline underline-offset-4 text-warm-cream/85 hover:text-[#fffedb]">
                  {page.name}
                </Link>
              ))}
            </p>
          )}
        </li>
      ))}
    </ul>
  )
}
