'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { setComfort, useComfort, type Comfort } from '@/lib/comfort'
import { canReadAloud, readPage, stopReading } from '@/lib/readAloud'
import { toggleSound } from '@/world/toggleSound'
import { useWorld } from '@/world/useWorld'

function Choice<T extends string>({ name, value, options, onChange }: { name: string; value: T; options: Array<[T, string]>; onChange: (value: T) => void }) {
  return (
    <fieldset className="comfort-choice">
      <legend>{name}</legend>
      <div>
        {options.map(([id, label]) => (
          <label key={id}>
            <input type="radio" name={name} checked={value === id} onChange={() => onChange(id)} />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}

const QUIET: Comfort = { movement: 'still', scene: 'plain', reading: 'easy', size: 'larger' }
const FULL: Comfort = { movement: 'moving', scene: 'full', reading: 'standard', size: 'standard' }

/** Settings for how the site moves, looks, reads and sounds. */
export default function ComfortPanel() {
  const comfort = useComfort()
  const sound = useWorld((state) => state.sound)
  const [reading, setReading] = useState(false)
  const [voice, setVoice] = useState(false)
  const path = usePathname()
  useEffect(() => setVoice(canReadAloud()), [])
  useEffect(() => () => stopReading(), [path])

  return (
    <div>
      <h2 className="text-xl font-bold">Comfort</h2>
      <p className="mt-1">Set the pace that suits us. This device remembers.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" className="comfort-button comfort-strong" onClick={() => { setComfort(QUIET); if (sound) toggleSound() }}>Quiet everything</button>
        <button type="button" className="comfort-button" onClick={() => setComfort(FULL)}>Start over</button>
      </div>
      <Choice name="Movement" value={comfort.movement} options={[['moving', 'Moving'], ['still', 'Still']]} onChange={(movement) => setComfort({ movement })} />
      <Choice name="Background" value={comfort.scene} options={[['full', 'Full'], ['soft', 'Softer'], ['plain', 'Plain']]} onChange={(scene) => setComfort({ scene })} />
      <Choice name="Reading" value={comfort.reading} options={[['standard', 'Standard'], ['easy', 'Easy reading']]} onChange={(next) => setComfort({ reading: next })} />
      <Choice name="Text size" value={comfort.size} options={[['standard', 'Standard'], ['larger', 'Larger'], ['largest', 'Largest']]} onChange={(size) => setComfort({ size })} />
      <Choice name="Sound" value={sound ? 'on' : 'off'} options={[['off', 'Off'], ['on', 'On']]} onChange={(next) => (next === 'on') !== sound && toggleSound()} />
      {voice && (
        <button
          type="button"
          className="comfort-button mt-5"
          onClick={() => {
            if (reading) stopReading()
            else readPage(() => setReading(false))
            setReading(!reading)
          }}
        >
          {reading ? 'Stop reading' : 'Read this page aloud'}
        </button>
      )}
    </div>
  )
}
