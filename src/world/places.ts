// The site as a landscape. Every page belongs to a place around the same flame.
// This list draws the map, aims the camera and fills the menu.

export interface Place {
  name: string
  href: string
  line: string
  pages: Array<{ href: string; name: string }>
}

export const PLACE_LIST: Place[] = [
  { name: 'The Stones', href: '/how-it-works', line: 'How it works, and the research beneath it', pages: [] },
  { name: 'The River', href: '/preparing', line: 'Preparing our days, our way', pages: [] },
  {
    name: 'The Door',
    href: '/venues',
    line: 'Practice spaces, and how to open one',
    pages: [
      { href: '/venues/register', name: 'Offer a space' },
      { href: '/venues/programming', name: 'Programming kit' },
      { href: '/venues/space-assets', name: 'Space assets' },
      { href: '/venues/digital-assets', name: 'Digital assets' },
      { href: '/venues/community', name: 'Community resources' },
    ],
  },
  { name: 'The Ring', href: '/global-calendar', line: 'A calendar of three-day pauses', pages: [] },
  {
    name: 'The Book',
    href: '/blog',
    line: 'Field notes and the library',
    pages: [{ href: '/resources/library', name: 'Content library' }],
  },
  {
    name: 'The Moon',
    href: '/press',
    line: 'Press, context and lineage',
    pages: [
      { href: '/press/media-center', name: 'Media center' },
      { href: '/press/context', name: 'Context and lineage' },
      { href: '/creative-context', name: 'Creative context' },
    ],
  },
  { name: 'The Three Shades', href: '/volunteer', line: 'Volunteer, and build this with us', pages: [] },
  { name: 'The Star', href: '/three-days-on', line: 'Three Days On, the path of intensity', pages: [] },
  { name: 'The Paper Flame', href: '/pledge', line: 'Begin our practice', pages: [] },
]

const under = (path: string, href: string) => path === href || path.startsWith(`${href}/`)

/** The place a page belongs to, or -1 for the flame at the centre. */
export const placeOf = (pathname: string) => {
  const path = pathname.replace(/\/$/, '') || '/'
  for (let i = 0; i < PLACE_LIST.length; i++) {
    const place = PLACE_LIST[i]
    if (under(path, place.href) || place.pages.some((page) => under(path, page.href))) return i
  }
  return -1
}
