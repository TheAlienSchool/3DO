import type { Metadata } from 'next'
import Lantern from '@/components/Lantern'

export const metadata: Metadata = {
  title: 'The Lantern | Three Days Off',
  description: 'A retired phone with one job left. It breathes when a stranger is here to breathe with you.',
}

export default function LanternPage() {
  return <Lantern />
}
