'use client'

import { useEffect, useState } from 'react'

const DAYS = [
  { key: 'pause', day: 'Pause', ask: 'What are we setting down?' },
  { key: 'breathe', day: 'Breathe', ask: 'What did the breath make room for?' },
  { key: 'observe', day: 'Observe', ask: 'What do we see more clearly?' },
] as const
type Words = Record<(typeof DAYS)[number]['key'], string>
const EMPTY: Words = { pause: '', breathe: '', observe: '' }
const SHELF = '3do-journal'

const save = (blob: Blob, name: string) => {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 4000)
}

const wrap = (pen: CanvasRenderingContext2D, text: string, wide: number) => {
  const lines: string[] = []
  text.split('\n').forEach((part) => {
    let line = ''
    part.split(/\s+/).forEach((word) => {
      const next = line ? `${line} ${word}` : word
      if (line && pen.measureText(next).width > wide) {
        lines.push(line)
        line = word
      } else line = next
    })
    lines.push(line)
  })
  return lines
}

/** A card to keep: the lantern, and our own words in its light. */
const paint = async (words: Words) => {
  const W = 1080, H = 1620
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const pen = canvas.getContext('2d') as CanvasRenderingContext2D
  const font = (weight: number, size: number) => `${weight} ${size}px "Inter Variable", Inter, sans-serif`
  await Promise.all([400, 600, 700].map((weight) => document.fonts.load(font(weight, 40)))).catch(() => undefined)

  const night = pen.createLinearGradient(0, 0, 0, H)
  night.addColorStop(0, '#050e11')
  night.addColorStop(0.55, '#10272c')
  night.addColorStop(1, '#0a1b1f')
  pen.fillStyle = night
  pen.fillRect(0, 0, W, H)
  const halo = pen.createRadialGradient(W / 2, 480, 20, W / 2, 480, 620)
  halo.addColorStop(0, 'rgba(243,160,70,0.55)')
  halo.addColorStop(0.45, 'rgba(200,110,40,0.16)')
  halo.addColorStop(1, 'rgba(0,0,0,0)')
  pen.fillStyle = halo
  pen.fillRect(0, 0, W, 1200)

  // Three shades side by side, each cut with its own day
  const cuts = [
    (x: number, w: number, top: number, h: number) => {
      for (let i = 0; i < 5; i++) {
        const drop = [0.2, 0.05, 0.3, 0.12, 0.24][i]
        pen.fillRect(x + (w * (i + 1)) / 6 - 4, top + h * (0.08 + drop), 8, h * (0.5 - drop * 0.3))
      }
    },
    (x: number, w: number, top: number, h: number) => {
      for (let r = 0; r < 8; r++) {
        const y = top + h * (0.14 + r * 0.1)
        pen.beginPath()
        for (let i = 0; i <= 30; i++) pen.lineTo(x + w * (0.1 + (0.8 * i) / 30), y + 9 * Math.sin(i * 0.42))
        pen.lineWidth = 4 + 9 * Math.exp(-Math.pow((r - 3.5) / 2, 2))
        pen.stroke()
      }
    },
    (x: number, w: number, top: number, h: number) => {
      for (let i = 0; i < 46; i++) {
        const a = i * 2.39996, d = Math.sqrt(i / 46)
        pen.beginPath()
        pen.arc(x + w / 2 + Math.cos(a) * d * w * 0.4, top + h / 2 + Math.sin(a) * d * h * 0.42, 3 + ((i * 7) % 9), 0, 7)
        pen.fill()
      }
    },
  ]
  ;[[180, 200, 380], [420, 240, 480], [700, 200, 330]].forEach(([x, w, h], day) => {
    const top = 700 - h
    const paper = pen.createRadialGradient(x + w / 2, 700 - h * 0.35, 8, x + w / 2, 700 - h * 0.35, h * 0.72)
    paper.addColorStop(0, '#ffe9b0')
    paper.addColorStop(0.4, '#f0a04a')
    paper.addColorStop(1, '#8b3f12')
    pen.fillStyle = paper
    pen.fillRect(x, top, w, h)
    pen.fillStyle = pen.strokeStyle = 'rgba(255,250,222,0.92)'
    cuts[day](x, w, top, h)
  })

  pen.fillStyle = '#fffedb'
  pen.font = font(700, 62)
  pen.fillText('Three Days Off', 110, 880)
  let y = 960
  DAYS.forEach(({ key, day }) => {
    pen.fillStyle = '#f3b356'
    pen.font = font(600, 30)
    pen.fillText(`${day} ::`, 110, y)
    pen.fillStyle = '#f5f1e8'
    let size = 34
    let lines: string[] = []
    // Longer words get a smaller hand, so everything fits
    do {
      pen.font = font(400, size)
      lines = wrap(pen, words[key].trim() || 'Held in quiet.', W - 220)
      size -= 2
    } while (lines.length * size * 1.4 > 122 && size > 16)
    lines.forEach((line, i) => pen.fillText(line, 110, y + 46 + i * (size + 2) * 1.35))
    y += 195
  })
  pen.fillStyle = 'rgba(245,241,232,0.8)'
  pen.font = font(400, 26)
  pen.fillText('ThreeDaysOff.com', 110, H - 60)
  return new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'))
}

/** Three lines to carry home. Words rest in this tab, and we may take them with us. */
export default function Keepsake() {
  const [words, setWords] = useState<Words>(EMPTY)
  const [said, setSaid] = useState('')

  useEffect(() => {
    try {
      const kept = sessionStorage.getItem(SHELF)
      if (kept) setWords({ ...EMPTY, ...JSON.parse(kept) })
    } catch {
      // Private windows may decline storage. The page still works.
    }
  }, [])

  const write = (key: keyof Words, value: string) => {
    const next = { ...words, [key]: value }
    setWords(next)
    try {
      sessionStorage.setItem(SHELF, JSON.stringify(next))
    } catch {
      // As above
    }
  }

  return (
    <div>
      <div className="space-y-3">
        {DAYS.map(({ key, day, ask }) => (
          <label key={key} className="block">
            <span className="block mb-1.5 text-warm-cream"><strong className="text-[#f7c47a]">{day} ::</strong> {ask}</span>
            <textarea
              rows={1}
              maxLength={220}
              value={words[key]}
              onChange={(event) => write(key, event.target.value)}
              className="keep-field"
            />
          </label>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="button"
          className="btn-light"
          onClick={async () => {
            const card = await paint(words)
            if (card) save(card, 'three-days-off-lantern.png')
            setSaid(card ? 'Our lantern is in the downloads.' : 'Please try the journal instead.')
          }}
        >
          Download our lantern
        </button>
        <button
          type="button"
          className="quiet-link"
          onClick={() => {
            const text = [`Three Days Off :: journal`, new Date().toLocaleDateString(), '', ...DAYS.map((d) => `${d.day} :: ${d.ask}\n${words[d.key].trim() || '...'}\n`)].join('\n')
            save(new Blob([text], { type: 'text/plain' }), 'three-days-off-journal.txt')
            setSaid('Our journal is in the downloads.')
          }}
        >
          Download as text
        </button>
      </div>
      <p role="status" className="mt-3 min-h-[1.5rem] text-warm-cream/85">
        {said || 'These words stay in this tab and leave when it closes.'}
      </p>
    </div>
  )
}
