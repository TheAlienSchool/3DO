import type { Metadata } from 'next'
// Served from this site, so visitors' browsers never contact Google for it
import '@fontsource-variable/inter'
import './globals.css'
import LanternBackdrop from '@/components/LanternBackdrop'

export const metadata: Metadata = {
  metadataBase: new URL('https://threedaysoff.com'),
  title: 'Three Days Off | A three-day practice of rest',
  description: 'A threesome with mind, body, and spirit. What would change if you gave yourself permission to pause?',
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
    <html lang="en">
      <head>
        <meta name="theme-color" content="#F5F1E8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Entrance animations start invisible. Without JavaScript, show everything. */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{ __html: '[style*="opacity:0"]{opacity:1!important;transform:none!important}' }}
          />
        </noscript>
      </head>
      <body className="antialiased">
        <LanternBackdrop />
        {/* Outlines for shaped windows, as fractions of their size */}
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <clipPath id="lantern-river" clipPathUnits="objectBoundingBox">
            <path d="M0 .3C.16 0 .3 .02 .48 .3S.82 .56 1 .22V.72C.84 1.02 .68 .98 .5 .74S.18 .5 0 .84Z" />
          </clipPath>
          <clipPath id="lantern-stones" clipPathUnits="objectBoundingBox">
            <ellipse cx=".5" cy=".14" rx=".2" ry=".13" />
            <ellipse cx=".47" cy=".44" rx=".33" ry=".155" />
            <ellipse cx=".51" cy=".81" rx=".48" ry=".19" />
          </clipPath>
        </svg>
        {children}
      </body>
    </html>
  )
}
