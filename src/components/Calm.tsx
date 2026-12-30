'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import { useComfort } from '@/lib/comfort'

/** Entrance animations follow the Comfort setting, and the device's own. */
export default function Calm({ children }: { children: ReactNode }) {
  const { movement } = useComfort()
  return <MotionConfig reducedMotion={movement === 'still' ? 'always' : 'user'}>{children}</MotionConfig>
}
