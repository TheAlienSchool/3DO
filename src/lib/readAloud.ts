// Reads the words of a page with the voice built into this device.

let marked: Element | null = null
let running = 0

const mark = (next: Element | null) => {
  marked?.classList.remove('being-read')
  next?.classList.add('being-read')
  marked = next
}
export const canReadAloud = () => typeof window !== 'undefined' && 'speechSynthesis' in window

export const stopReading = () => {
  running++
  if (canReadAloud()) window.speechSynthesis.cancel()
  mark(null)
}

export const readPage = (onDone: () => void) => {
  stopReading()
  const run = running
  const lines = Array.prototype.slice
    .call(document.querySelectorAll('main h1, main h2, main h3, main p, main li, main summary, main dt, main dd'))
    .filter((line: HTMLElement) => line.innerText?.trim() && line.offsetParent && !line.querySelector('p, li, h3')) as HTMLElement[]
  // Begin with what is on screen
  const start = Math.max(0, lines.findIndex((line) => line.getBoundingClientRect().bottom > 90))
  const voices = window.speechSynthesis.getVoices().filter((voice) => voice.lang.startsWith('en'))
  // A voice that lives on the device keeps the words on the device
  const voice = voices.filter((v) => v.localService)[0]
  const next = (i: number) => {
    if (run !== running) return
    if (i >= lines.length) {
      mark(null)
      return onDone()
    }
    const words = new SpeechSynthesisUtterance(lines[i].innerText.replace(/::/g, ','))
    words.rate = 0.92
    words.lang = 'en'
    if (voice) words.voice = voice
    words.onend = () => next(i + 1)
    words.onerror = () => run === running && (stopReading(), onDone())
    mark(lines[i])
    lines[i].scrollIntoView({ block: 'center', behavior: 'auto' })
    window.speechSynthesis.speak(words)
  }
  next(start)
}
