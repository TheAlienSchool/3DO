'use client'

import React, { useState, useEffect, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { breathLevel } from '@/lib/breath'
import { useBreathingRoom, useBreathPhase, useThreeBreaths } from '@/lib/useBreathing'

// Wave Particle - Each person breathing creates a wave particle
interface WaveParticle {
  id: string
  type: 'individual' | 'venue'
  x: number // 0-100 (percentage across wave)
  amplitude: number // Height of wave influence
  timestamp: Date
  isNew: boolean
}

// Main Breathing Network Component - Wave Visualization
const BreathingNetwork: React.FC = () => {
  const room = useBreathingRoom({ present: true })
  const breathingPhase = useBreathPhase()
  const [testParticles, setTestParticles] = useState<WaveParticle[]>([]) // Development buttons only
  const participants = useMemo<WaveParticle[]>(
    () => [
      ...room.people.map((person) => ({
        id: person.id,
        type: person.type,
        x: person.x,
        amplitude: person.amplitude,
        timestamp: person.joinedAt,
        isNew: false,
      })),
      ...testParticles,
    ],
    [room.people, testParticles]
  )
  const [mounted, setMounted] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => setMounted(true), [])

  // Wave Drawing - Canvas-based for smooth performance
  useEffect(() => {
    if (!mounted || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const updateSize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * window.devicePixelRatio
      canvas.height = rect.height * window.devicePixelRatio
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
    }
    updateSize()
    window.addEventListener('resize', updateSize)

    const drawWave = () => {
      // Shape and motion come from the shared clock, so every screen shows the same breath
      const now = Date.now()
      const wavePhase = ((now % 600000) / 1000) * 1.5
      const waveAmplitude = 16 + 18 * breathLevel(now)

      const width = canvas.width / window.devicePixelRatio
      const height = canvas.height / window.devicePixelRatio

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw base wave (represents the collective breathing)
      ctx.beginPath()
      ctx.strokeStyle = participants.length === 0 ? 'rgba(148, 163, 184, 0.2)' : 'rgba(148, 163, 184, 0.4)'
      ctx.lineWidth = 2

      const baseY = height / 2

      for (let x = 0; x < width; x++) {
        const frequency = 0.02 + (participants.length * 0.001) // More people = faster wave
        const y = baseY + Math.sin(x * frequency + wavePhase) * waveAmplitude

        if (x === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      ctx.stroke()

      // Draw participant waves (each person adds to the wave)
      participants.forEach((particle, index) => {
        const particleX = (particle.x / 100) * width
        const particleAmplitude = particle.amplitude * (particle.type === 'venue' ? 1.5 : 1)

        ctx.beginPath()
        ctx.strokeStyle = particle.type === 'venue'
          ? 'rgba(100, 116, 139, 0.3)'
          : 'rgba(148, 163, 184, 0.2)'
        ctx.lineWidth = particle.type === 'venue' ? 2 : 1

        for (let x = 0; x < width; x++) {
          const distance = Math.abs(x - particleX) / width
          const influence = Math.exp(-distance * 5) // Wave influence falls off with distance
          const frequency = 0.02
          const phaseShift = index * 0.5
          const y = baseY +
            Math.sin(x * frequency + wavePhase + phaseShift) *
            waveAmplitude *
            influence *
            particleAmplitude

          if (x === 0) {
            ctx.moveTo(x, y)
          } else {
            ctx.lineTo(x, y)
          }
        }
        ctx.stroke()

        // Draw particle dot on the wave
        const particleFrequency = 0.02
        const particleY = baseY +
          Math.sin(particleX * particleFrequency + wavePhase) *
          waveAmplitude

        ctx.beginPath()
        ctx.fillStyle = particle.isNew
          ? 'rgba(148, 163, 184, 1)'
          : (particle.type === 'venue' ? 'rgba(100, 116, 139, 0.8)' : 'rgba(148, 163, 184, 0.6)')
        ctx.arc(particleX, particleY, particle.type === 'venue' ? 6 : 4, 0, Math.PI * 2)
        ctx.fill()

        // Pulse for new participants
        if (particle.isNew) {
          ctx.beginPath()
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.3)'
          ctx.lineWidth = 2
          ctx.arc(particleX, particleY, 12 + Math.sin(now / 300) * 4, 0, Math.PI * 2)
          ctx.stroke()
        }
      })

      animationRef.current = requestAnimationFrame(drawWave)
    }

    drawWave()

    return () => {
      window.removeEventListener('resize', updateSize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [participants, mounted])

  // Add new participant (development only)
  const addParticipant = (type: 'individual' | 'venue' = 'individual') => {
    const newParticle: WaveParticle = {
      id: `particle-${Date.now()}-${Math.random()}`,
      type,
      x: Math.random() * 100, // Random position across wave
      amplitude: 0.5 + Math.random() * 0.5, // Random amplitude
      timestamp: new Date(),
      isNew: true
    }

    setTestParticles(prev => [...prev, newParticle])

    // Remove "new" status after 4 seconds
    setTimeout(() => {
      setTestParticles(prev =>
        prev.map(p => p.id === newParticle.id ? { ...p, isNew: false } : p)
      )
    }, 4000)
  }

  // Time ago helper
  const timeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000)
    if (seconds < 60) return `${seconds}s ago`
    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.floor(minutes / 60)
    return `${hours}h ago`
  }

  if (!mounted) {
    return <div className="h-64 w-full bg-warm-cream/20 rounded-lg animate-pulse" />
  }

  const totalCount = participants.length
  const lastJoined = participants.length > 0
    ? participants[participants.length - 1]
    : null

  return (
    <div className="relative w-full h-64 lg:h-80 overflow-hidden rounded-lg bg-gradient-to-br from-warm-cream/10 to-sage-green/10">

      {/* Wave Visualization Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Empty State */}
      <AnimatePresence>
        {totalCount === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <motion.div
              animate={{
                scale: breathingPhase === 'inhale' ? 1.05 : 1,
              }}
              transition={{
                duration: breathingPhase === 'inhale' ? 4 : 6,
                ease: "easeInOut"
              }}
              className="text-center"
            >
              {room.status === 'connected' ? (
                <>
                  <div className="text-6xl md:text-7xl font-light text-deep-brown/30 mb-4">
                    0
                  </div>
                  <p className="text-deep-brown/60 mb-6 text-lg">
                    No one is preparing right now
                  </p>
                  <p className="text-sage-green font-medium">
                    Be the first to breathe
                  </p>
                </>
              ) : (
                <p className="text-deep-brown/70 text-lg px-6">
                  {room.status === 'connecting'
                    ? 'Finding the room'
                    : 'The live room is resting. The breath is still shared.'}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Participant Count */}
      {totalCount > 0 && (
        <div className="absolute top-4 left-4 pointer-events-none">
          <motion.div
            animate={{
              scale: breathingPhase === 'inhale' ? 1.02 : 1,
            }}
            transition={{
              duration: breathingPhase === 'inhale' ? 4 : 6,
              ease: "easeInOut"
            }}
            className="text-4xl md:text-5xl font-light text-deep-brown"
          >
            {totalCount}
          </motion.div>
          <div className="text-sm text-deep-brown/70 font-medium">
            {totalCount === 1 ? 'person' : 'people'} preparing now
          </div>

          {lastJoined && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-sage-green mt-2"
            >
              Someone joined {timeAgo(lastJoined.timestamp)}
            </motion.div>
          )}
        </div>
      )}

      {/* Breathing Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
        <motion.div
          animate={{
            scale: breathingPhase === 'inhale' ? 1.05 : 1
          }}
          transition={{
            duration: breathingPhase === 'inhale' ? 4 : 6,
            ease: "easeInOut"
          }}
          className="flex items-center gap-3 bg-warm-cream/80 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg"
        >
          <motion.div
            animate={{
              scale: breathingPhase === 'inhale' ? 1.5 : 1
            }}
            transition={{
              duration: breathingPhase === 'inhale' ? 4 : 6,
              ease: "easeInOut"
            }}
            className="w-3 h-3 rounded-full bg-sage-green"
          />
          <span className="text-sm font-medium text-deep-brown">
            {breathingPhase === 'inhale' ? 'Breathe in (4s)' : 'Breathe out (6s)'}
          </span>
        </motion.div>
      </div>

      {/* Live Indicator - only when it is */}
      {room.status === 'connected' && <div className="absolute top-4 right-4 pointer-events-none">
        <div className="flex items-center gap-2 text-xs text-deep-brown/50">
          <motion.span
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            ●
          </motion.span>
          Live
        </div>
      </div>}

      {/* Development Testing Buttons */}
      {process.env.NODE_ENV === 'development' && (
        <div className="absolute bottom-4 right-4 space-x-2 pointer-events-auto">
          <button
            onClick={() => addParticipant('individual')}
            className="px-3 py-1.5 text-xs bg-sage-green text-warm-cream rounded-full hover:bg-sage-green/80 transition-colors"
          >
            + Person
          </button>
          <button
            onClick={() => addParticipant('venue')}
            className="px-3 py-1.5 text-xs bg-deep-brown text-warm-cream rounded-full hover:bg-deep-brown/80 transition-colors"
          >
            + Venue
          </button>
          {participants.length > 0 && (
            <button
              onClick={() => setTestParticles([])}
              className="px-3 py-1.5 text-xs bg-warm-cream text-deep-brown rounded-full hover:bg-warm-cream/80 transition-colors"
            >
              Reset
            </button>
          )}
        </div>
      )}

      {/* Wave Momentum Message */}
      {totalCount >= 3 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        >
          <div className="text-center">
            <p className="text-sage-green/80 font-medium text-lg">
              The wave is building
            </p>
          </div>
        </motion.div>
      )}
    </div>
  )
}

// Simple Join Button Component
interface JoinButtonProps {
  onJoin: () => void
  children: React.ReactNode
  className?: string
}

const JoinBreathingButton: React.FC<JoinButtonProps> = ({
  onJoin,
  children,
  className = ''
}) => {
  // Announced to the room while they last, so these breaths light Lanterns
  const { breath, start } = useThreeBreaths(onJoin)
  const phase = useBreathPhase()

  if (breath !== null) {
    return (
      <motion.div
        className={`p-6 bg-warm-cream/90 rounded-lg border border-sage-green/20 ${className}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="text-center">
          <p className="text-sage-green mb-4 font-medium">
            Take three breaths before joining
          </p>
          <div className="text-deep-brown/70 mb-6">
            {breath === 0 ? 'Settle in. The next breath is coming.' : `Breath ${breath} of 3`}
          </div>

          <motion.div
            className="w-16 h-16 mx-auto mb-4 rounded-full bg-sage-green/20 flex items-center justify-center"
            animate={{ scale: phase === 'inhale' ? 1.3 : 1 }}
            transition={{ duration: phase === 'inhale' ? 4 : 6, ease: 'easeInOut' }}
          >
            <div className="w-8 h-8 rounded-full bg-sage-green/40" />
          </motion.div>

          <p className="text-xs text-deep-brown/50">
            4 seconds in • 6 seconds out
          </p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.button
      onClick={start}
      className={`btn-primary ${className}`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  )
}

export default BreathingNetwork
export { JoinBreathingButton }
