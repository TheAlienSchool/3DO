import type { Metadata } from 'next'
import PlainPage from '@/components/PlainPage'

export const metadata: Metadata = {
  title: 'Accessibility | Three Days Off',
  description: 'What works today for people using assistive technology on Three Days Off, what doesn’t yet, and how to tell us.',
}

export default function AccessibilityPage() {
  return (
    <PlainPage
      title="Accessibility"
      intro="Rest belongs to everyone, so this site should work for everyone. We aim to meet WCAG 2.2 at level AA. We haven’t completed a full audit, so we can’t say that we do yet."
    >
      <h2>What to expect today</h2>
      <ul>
        <li>The pages are real text, and can be read without JavaScript. The breathing room, the Lantern and the forms need it.</li>
        <li>If your device asks for reduced motion, the Lantern holds a steady glow instead of brightening and dimming.</li>
        <li>The Lantern tells screen readers in words when someone arrives and when to breathe in and out.</li>
      </ul>

      <h2>What isn’t good enough yet</h2>
      <ul>
        <li>Some text and buttons may not have enough contrast.</li>
        <li>Our films don’t have captions or transcripts yet.</li>
        <li>Some entrance animations still play when reduced motion is on.</li>
      </ul>

      <h2>Tell us what got in your way</h2>
      <p>
        Write to <a href="mailto:Community@ThreeDaysOff.com?subject=Accessibility">Community@ThreeDaysOff.com</a> with the page
        and what happened. If you need something from this site in another form, ask, and we’ll do our best to send it.
      </p>
    </PlainPage>
  )
}
