import type { Metadata } from 'next'
// Served from this site, so visitors' browsers never contact Google for it
import '@fontsource-variable/inter'
// For Easy reading. Fetched only when someone chooses it.
import '@fontsource/atkinson-hyperlegible/latin-400.css'
import '@fontsource/atkinson-hyperlegible/latin-700.css'
import './globals.css'
import Calm from '@/components/Calm'
import { COMFORT_SCRIPT } from '@/lib/comfortScript'
import LanternWorld from '@/components/LanternWorld'

export const metadata: Metadata = {
  metadataBase: new URL('https://threedaysoff.com'),
  title: 'Three Days Off | A three-day practice of rest',
  description: 'Light a candle and walk through three days of rest: pause, breathe, observe. A threesome with mind, body, and spirit.',
  keywords: ['meditation', 'wellness', 'rest', 'sabbatical', 'mindfulness', 'pause'],
  authors: [{ name: 'Kamau Zuberi Akabueze' }],
  creator: 'Kamau Zuberi Akabueze',
  publisher: 'Three Days Off',
  openGraph: {
    title: 'Three Days Off | What Would Change If You Gave Yourself Permission to Pause?',
            description: 'A threesome with mind, body, and spirit. Join the next global pause in 2028.',
    url: 'https://threedaysoff.com',
    siteName: 'Three Days Off',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Three Days Off | What Would Change If You Gave Yourself Permission to Pause?',
            description: 'A threesome with mind, body, and spirit. Join the next global pause in 2028.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#071518" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script dangerouslySetInnerHTML={{ __html: COMFORT_SCRIPT }} />
        {/* Entrance animations start invisible. Without JavaScript, show everything. */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{ __html: '[style*="opacity:0"]{opacity:1!important;transform:none!important}' }}
          />
        </noscript>
      </head>
      <body className="antialiased">
        <LanternWorld />
        <Calm>{children}</Calm>
      </body>
    </html>
  )
}
