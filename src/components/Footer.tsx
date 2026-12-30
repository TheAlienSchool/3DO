import Link from 'next/link'
import Mark from '@/components/Mark'
import { PLACE_LIST } from '@/world/places'

const QUIET = [
  { href: '/lantern', name: 'The Lantern' },
  { href: '/privacy', name: 'Privacy' },
  { href: '/accessibility', name: 'Accessibility' },
  { href: '/contact', name: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#071518] text-warm-cream">
      <div className="container-contemplative py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 min-h-[44px]">
              <Mark className="w-11 h-11" />
              <span className="text-lg font-bold">Three Days Off</span>
            </Link>
            <p className="mt-5 max-w-xs text-warm-cream/85">
              A practice from{' '}
              <a href="https://thealienschool.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#fffedb]">The Alien School</a>,
              created by Kamau Zuberi Akabueze.
            </p>
            <p className="mt-5 max-w-xs text-warm-cream/85">
              A sister practice ::{' '}
              <a href="https://wayof.netlify.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-[#fffedb]">The Stone Forger&apos;s Way</a>
            </p>
          </div>
          <nav aria-label="Every page" className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-7">
            {PLACE_LIST.map((place) => (
              <div key={place.href}>
                <Link href={place.href} className="block py-1 font-semibold hover:text-[#fffedb]">{place.name}</Link>
                <p className="text-[0.95rem] text-warm-cream/80">{place.line}</p>
                {place.pages.map((page) => (
                  <Link key={page.href} href={page.href} className="block py-1.5 text-[0.95rem] text-warm-cream/85 underline underline-offset-4 decoration-warm-cream/30 hover:text-[#fffedb]">
                    {page.name}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-14 pt-6 border-t border-warm-cream/20 flex flex-wrap gap-x-8 gap-y-2">
          {QUIET.map((link) => (
            <Link key={link.href} href={link.href} className="py-2 hover:text-[#fffedb]">{link.name}</Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
