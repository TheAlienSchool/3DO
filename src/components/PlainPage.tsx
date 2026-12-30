import type { ReactNode } from 'react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

/** Quiet layout for pages people come to for facts. */
export default function PlainPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main id="main-content">
        <article className="post">
          <header data-window className="post-hero">
            <h1 className="text-display">{title}</h1>
            <p className="mt-6 text-xl leading-relaxed">{intro}</p>
          </header>
          <div className="paper-sheet text-lg leading-relaxed [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-3 [&_h2:first-child]:mt-0 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-2 [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
