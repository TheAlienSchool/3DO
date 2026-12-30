'use client'

import { useState } from 'react'
import { creativeContext } from '@/lib/creativeContext'

export default function CreativeContextActions() {
  const [said, setSaid] = useState('')
  const text = () => JSON.stringify(creativeContext, null, 2)
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <button
        type="button"
        className="btn-light"
        onClick={() => {
          const link = document.createElement('a')
          link.href = URL.createObjectURL(new Blob([text()], { type: 'application/json' }))
          link.download = 'three-days-off-creative-context.json'
          link.click()
          setTimeout(() => URL.revokeObjectURL(link.href), 4000)
          setSaid('It is in the downloads.')
        }}
      >
        Download as JSON
      </button>
      <button
        type="button"
        className="quiet-link"
        onClick={() => navigator.clipboard.writeText(text()).then(() => setSaid('Copied.'), () => setSaid('Please use the download instead.'))}
      >
        Copy for an AI tool
      </button>
      <span role="status">{said}</span>
    </div>
  )
}
