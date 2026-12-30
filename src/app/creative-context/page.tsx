import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import CreativeContextActions from '@/components/CreativeContextActions'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'
import { creativeContext as c } from '@/lib/creativeContext'

export const metadata: Metadata = {
  title: 'Creative Context | Three Days Off',
  description: 'The voice, colours, light, sound and glossary of Three Days Off, in one place for partners, press and AI tools.',
}

const Part = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-4 border-t border-deep-brown/20 py-10 md:grid-cols-[11rem_1fr]">
    <h2 className="text-xl font-bold">{title}</h2>
    <div>{children}</div>
  </section>
)
const Pairs = ({ of }: { of: Record<string, string> }) => (
  <dl className="space-y-4">
    {Object.entries(of).map(([name, line]) => (
      <div key={name}>
        <dt className="font-semibold">{name}</dt>
        <dd className="text-deep-brown/85">{line}</dd>
      </div>
    ))}
  </dl>
)

export default function CreativeContextPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content">
        <article className="post">
          <header data-window className="post-hero">
            <h1 className="text-display">Creative context</h1>
            <p className="mb-8 text-xl leading-relaxed">
              One source of truth for how we speak, look and sound. Take a breath, take what helps, and make something kind with it.
            </p>
            <CreativeContextActions />
          </header>
          <div className="paper-sheet text-lg leading-relaxed">
            <Part title="Promise">
              <p className="text-2xl font-semibold leading-snug">{c.philosophy.promise}</p>
              <p className="mt-3 text-xl">{c.philosophy.movementLine} {c.philosophy.stance}</p>
              <p className="mt-4">{c.philosophy.practice.join(', ')}. {c.philosophy.movement}.</p>
              <p className="mt-2">{c.philosophy.breath}</p>
            </Part>
            <Part title="Colour">
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-6">
                {Object.entries(c.tokens.colour).map(([name, value]) => (
                  <li key={name}>
                    <span aria-hidden="true" className="block h-20 rounded-lg border border-deep-brown/20" style={{ backgroundColor: value }} />
                    <span className="mt-2 block text-base font-semibold">{name}</span>
                    <span className="block text-base tabular-nums">{value}</span>
                  </li>
                ))}
              </ul>
            </Part>
            <Part title="Craft">
              <Pairs of={{ Type: c.tokens.type, Material: c.tokens.material, Light: c.tokens.light, Sound: c.tokens.sound }} />
            </Part>
            <Part title="Voice"><Pairs of={c.voice} /></Part>
            <Part title="Glossary"><Pairs of={c.glossary} /></Part>
            <Part title="Journey">
              <ol className="space-y-2">{c.journey.map((step) => <li key={step}>{step}</li>)}</ol>
            </Part>
            <Part title="Places">
              <ul className="space-y-3">
                {c.places.map((place) => (
                  <li key={place.path}>
                    <Link href={place.path} className="text-link font-semibold">{place.name}</Link> <span className="text-deep-brown/85">{place.holds}</span>
                  </li>
                ))}
              </ul>
            </Part>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
