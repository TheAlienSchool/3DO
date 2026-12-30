import type { Metadata } from 'next'
import Link from 'next/link'
import LanternWindow from '@/components/LanternWindow'

export const metadata: Metadata = { title: 'This page is resting | Three Days Off' }

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative isolate min-h-screen flex flex-col items-center justify-center text-center px-6 py-16 text-warm-cream"
    >
      <LanternWindow />
      <h1 className="text-hero mb-6">This page is resting</h1>
      <p className="text-xl max-w-md mb-10">That path has moved on, and a light is still on for us.</p>
      <Link href="/" className="inline-flex items-center min-h-[48px] px-8 rounded-full bg-[#fffedb] text-deep-brown font-semibold">
        Go to the homepage
      </Link>
    </main>
  )
}
