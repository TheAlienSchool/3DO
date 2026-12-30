import type { Metadata } from 'next'
import '@fontsource-variable/inter'
import './globals.css'

// Inter is served from this site, so visitors' browsers never contact Google for it
const fontClassName = 'font-sans'

export const metadata: Metadata = {
  metadataBase: new URL('https://threedaysoff.com'),
  title: 'Three Days Off | A three-day practice of rest',
  description: 'A threesome with mind, body, and spirit. What would change if you gave yourself permission to pause?',
  keywords: ['meditation', 'wellness', 'rest', 'sabbatical', 'mindfulness', 'pause', 'labor day'],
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
      <body className={`${fontClassName} selection-styling antialiased`}>
        {children}
      </body>
    </html>
  )
}
