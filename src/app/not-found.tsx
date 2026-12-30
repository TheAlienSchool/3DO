import type { Metadata } from 'next'
import Link from 'next/link'
import LanternWindow from '@/components/LanternWindow'

export const metadata: Metadata = { title: 'Page not found | Three Days Off' }

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative isolate min-h-screen flex flex-col items-center justify-center text-center px-6 py-16 text-warm-cream bg-[#10272c]"
    >
      <LanternWindow place={9} behindText className="absolute inset-0 -z-10" />
      <h1 className="text-hero mb-6">This page is resting</h1>
      <p className="text-xl max-w-md mb-10">We couldn’t find what you were looking for, but a light is on.</p>
      <Link href="/" className="inline-flex items-center min-h-[48px] px-8 rounded-full bg-[#fffedb] text-deep-brown font-semibold">
        Go to the homepage
      </Link>
    </main>
  )
}
