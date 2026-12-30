import type { Metadata } from 'next'
import PlainPage from '@/components/PlainPage'

export const metadata: Metadata = {
  title: 'Accessibility | Three Days Off',
  description: 'What works today for people using assistive technology on Three Days Off, what we are still building, and how to tell us.',
}

export default function AccessibilityPage() {
  return (
    <PlainPage
      title="Accessibility"
      intro="Rest belongs to everyone, so this site should work for everyone. We aim to meet WCAG 2.2 at level AA. A full audit is still ahead of us, so today that is an aim."
    >
      <h2>Set your own comfort</h2>
      <p>The Comfort button is at the top of every page. This device remembers what you choose.</p>
      <ul>
        <li><strong>Quiet everything:</strong> one press for a still, plain page with larger, spaced words and silence.</li>
        <li><strong>Movement:</strong> moving or still. If your device asks for reduced motion, we follow it.</li>
        <li><strong>Background:</strong> the full landscape, a softer and dimmer one, or a plain colour with one column.</li>
        <li><strong>Reading:</strong> Easy reading adds room between letters, words and lines, keeps text on the left, removes italics and uses Atkinson Hyperlegible, a typeface from the Braille Institute.</li>
        <li><strong>Text size:</strong> three sizes, along with your browser’s own zoom.</li>
        <li><strong>Sound:</strong> silent until you ask for it.</li>
        <li><strong>Read aloud:</strong> your device’s voice reads the page and marks its place.</li>
      </ul>

      <h2>What to expect today</h2>
      <ul>
        <li>The pages are real text, readable without JavaScript. The breathing room, the lantern world, the Lantern and the forms use it.</li>
        <li>If your device asks for reduced motion, the lanterns hold a steady glow, and the world behind the pages becomes a still picture that changes as you move through it.</li>
        <li>The Lantern tells screen readers in words when someone arrives and when to breathe in and out.</li>
      </ul>

      <h2>What we are still building</h2>
      <ul>
        <li>Some smaller text on paper still needs stronger contrast.</li>
        <li>Our films still need captions and transcripts.</li>
        <li>The landscape behind the pages is a picture only. Every place in it is also a plain link in the Map and at the foot of each page</li>
      </ul>

      <h2>Tell us what would help</h2>
      <p>
        Write to <a href="mailto:Community@ThreeDaysOff.com?subject=Accessibility">Community@ThreeDaysOff.com</a> with the page
        and what happened. If you need something from this site in another form, ask, and we’ll do our best to send it.
      </p>
    </PlainPage>
  )
}
