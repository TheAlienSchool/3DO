import Link from 'next/link'
import { ChevronDown, Flame, Laptop, Puzzle, Users } from 'lucide-react'
import ContemplativeVideoPlayer from '@/components/ContemplativeVideoPlayer'
import Footer from '@/components/Footer'
import Journey from '@/components/Journey'
import LanternWindow from '@/components/LanternWindow'
import Navigation from '@/components/Navigation'

const STONES = [
  {
    Icon: Laptop,
    name: 'Digital fatigue',
    weight: 'Constant input, a full inbox, a tired pair of eyes.',
    becomes: 'Becomes attention we can give to each other',
    note: 'Cognitive load theory: doing fewer things at once frees working memory.',
  },
  {
    Icon: Puzzle,
    name: 'Fragmented attention',
    weight: 'Scattered focus, and a mind in many rooms.',
    becomes: 'Becomes presence, whole and in one place',
    note: 'Attention restoration theory: quiet, natural settings help directed attention recover.',
  },
  {
    Icon: Flame,
    name: 'Burnout',
    weight: 'Exhaustion, overwhelm, a creative well run low.',
    becomes: 'Becomes genius, through integration',
    note: 'The World Health Organization describes burnout as an occupational phenomenon.',
  },
  {
    Icon: Users,
    name: 'Isolation',
    weight: 'Loneliness, and a community in pieces.',
    becomes: 'Becomes solidarity and good company',
    note: 'Studies of shared ritual describe people who move and breathe together feeling closer.',
  },
]

const ASPECTS = [
  { name: 'Mind', does: 'Pause', field: 'Philosophical and psychological', line: 'Stepping back from analysis gives philosophy room to speak.' },
  { name: 'Body', does: 'Breathe', field: 'Somatic and scientific', line: 'Conscious breathing bridges all three aspects.' },
  { name: 'Spirit', does: 'Observe', field: 'Meaning and ritual', line: 'We sense the deeper currents beneath our first reaction.' },
]

const QUESTIONS = [
  {
    ask: '“Where would I find three days?”',
    say: 'Often they are already there: a weekend, a holiday, a gap between jobs. Three Days Off works with stolen moments or abundant hours, and essential responsibilities can stay in place while we practice.',
  },
  {
    ask: '“I have tried meditation and retreats already.”',
    say: 'This is conscious integration of what we are already doing: eating, moving, breathing, thinking. The practice meets us where we are, in ordinary conditions.',
  },
  {
    ask: '“This sounds a little mystical.”',
    say: 'The framework draws on neuroscience, workplace psychology and global health research. The mysticism is optional, and the research page shows its sources.',
    more: { href: '/how-it-works', label: 'See the research foundation' },
  },
  {
    ask: '“What if I am lazy and calling it self-care?”',
    say: 'Rest is part of how capacity grows. Bringing mind, body, and spirit together builds the coherence that sustained creative work asks for.',
  },
  {
    ask: '“My work and family rely on me.”',
    say: 'The practice is free, and the permission is ours to give. Our boundary templates keep the door open for true emergencies while making room for integration. The people who rely on us meet someone clearer.',
    more: { href: '/blog/boundary-templates-guide', label: 'Open the boundary templates' },
  },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content">
        <Journey />

        <section className="paper paper-lift">
          <div className="container-contemplative breathing-space">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
              <div className="lg:sticky lg:top-32 self-start">
                <h2 className="text-display">The light we carry, and what it can become</h2>
                <p className="mt-6 text-lg leading-relaxed">
                  Every one of us carries a light. Exhaustion, noise and isolation settle over it like stones. Three Days Off is how we
                  lift them, together, so the light can reach someone else.
                </p>
                <p className="mt-4 text-lg font-semibold leading-relaxed">
                  Rest is activism. A rested person can stand beside another, and that is how a movement begins.
                </p>
                <p className="mt-6">
                  Learn to shape the stones themselves with{' '}
                  <a href="https://wayof.netlify.app" target="_blank" rel="noopener noreferrer" className="text-link">The Stone Forger&apos;s Way</a>.
                </p>
              </div>
              <ul className="divide-y divide-deep-brown/20 border-y border-deep-brown/20">
                {STONES.map(({ Icon, name, weight, becomes, note }) => (
                  <li key={name} className="grid grid-cols-[2.5rem_1fr] gap-x-5 py-7">
                    <Icon className="mt-1 w-7 h-7 text-[#a0561c]" strokeWidth={1.5} aria-hidden="true" />
                    <div>
                      <h3 className="text-xl font-semibold">{name}</h3>
                      <p className="mt-1">{weight}</p>
                      <p className="mt-2 font-semibold text-sage-green">{becomes}</p>
                      <p className="mt-2 text-[0.95rem] text-deep-brown/80">{note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="paper paper-deep">
          <div className="container-contemplative breathing-space">
            <h2 className="text-display max-w-3xl">Most practices train one aspect. This one trains their collaboration.</h2>
            <div className="mt-14 grid gap-px bg-deep-brown/20 border-y border-deep-brown/20 md:grid-cols-3">
              {ASPECTS.map((aspect) => (
                <div key={aspect.name} className="bg-[#efe8d9] py-8 md:px-8 md:first:pl-0">
                  <h3 className="text-3xl font-bold tracking-tight">{aspect.name} <span className="font-light">:: {aspect.does}</span></h3>
                  <p className="mt-2 text-deep-brown/80">{aspect.field}</p>
                  <p className="mt-6 text-lg leading-relaxed">{aspect.line}</p>
                </div>
              ))}
            </div>
            <p className="mt-12 max-w-2xl text-xl leading-relaxed">
              Where the three meet, we find <strong>integrated choice</strong>: decisions made with a clear mind, a listening body and a
              sense of meaning. Choices that serve the whole self.
            </p>
            {/* Appears once the film has been uploaded */}
            <ContemplativeVideoPlayer
              quiet
              src="/videos/THREE_DAYS_OFF__A_Festival_of_Stillness.mp4"
              poster="/images/festival-stillness-poster.jpg"
              title="Three Days Off :: a festival of stillness"
              description="The practice, in motion"
              className="mt-14 aspect-video"
            />
          </div>
        </section>

        <section className="paper paper-drop">
          <div className="container-contemplative breathing-space">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-display mb-10">Honest questions</h2>
              <div className="border-t border-deep-brown/20">
                {QUESTIONS.map(({ ask, say, more }) => (
                  <details key={ask} className="group border-b border-deep-brown/20">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                      {ask}
                      <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="pb-7 pr-10 text-lg leading-relaxed text-deep-brown/90">
                      {say}
                      {more && <> <Link href={more.href} className="text-link">{more.label}</Link></>}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="night-window">
          <LanternWindow />
          <div className="container-contemplative breathing-space">
            <div className="max-w-2xl">
              <h2 className="text-display">Any three days can become the practice.</h2>
              <p className="mt-6 mb-10 text-xl leading-relaxed text-warm-cream/90">
                Mind, body, and spirit, preparing together for what matters. It is free, it is ours, and it is always available.
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link href="/pledge" className="btn-light">Begin Your Practice</Link>
                <Link href="/venues/register" className="quiet-link">Offer a practice space</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
