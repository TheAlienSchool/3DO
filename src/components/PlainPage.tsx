import type { ReactNode } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

/** Quiet layout for pages people come to for facts. */
export default function PlainPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-warm-cream">
      <Navigation />
      <main id="main-content" className="max-w-3xl mx-auto px-6 pt-36 pb-20 text-lg leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-2 [&_a]:underline [&_a]:underline-offset-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">{title}</h1>
        <p className="text-xl">{intro}</p>
        {children}
      </main>
      <Footer />
    </div>
  )
}
