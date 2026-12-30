import type { Metadata } from 'next'
import PlainPage from '@/components/PlainPage'

export const metadata: Metadata = {
  title: 'Privacy | Three Days Off',
  description: 'What Three Days Off knows about you: almost nothing. What the site, the breathing room and the forms do with information.',
}

export default function PrivacyPage() {
  return (
    <PlainPage
      title="Privacy"
      intro="You can use everything on this site without telling us who you are. We don’t run ads, use analytics, set tracking cookies or sell information."
    >
      <h2>When you visit</h2>
      <p>
        Our web host, Bluehost, receives the technical details any website needs to answer you, such as your IP address, the
        page you asked for and your browser type. It may keep these in server logs for security and to keep the site running.
        We don’t use them to work out who you are.
      </p>

      <h2>In the breathing room</h2>
      <p>
        The homepage and the Lantern connect to a live service run by Supabase, so people can sense each other. While you have
        the homepage open, or are taking three breaths, others can receive:
      </p>
      <ul>
        <li>a random code made for that visit</li>
        <li>a random position on the wave</li>
        <li>when you arrived, and whether you are taking three breaths</li>
      </ul>
      <p>
        There is no name, location or message. We don’t save it in a database, and it goes when you leave. A Lantern resting
        as an ember listens without announcing itself. Supabase also receives your IP address, as any connection requires, and
        may keep its own technical logs.
      </p>

      <h2>When you fill in a form</h2>
      <ul>
        <li><strong>Pledge:</strong> what you write stays in your browser tab. It isn’t sent or saved.</li>
        <li><strong>Practice spaces and calendar partnership:</strong> these prepare an email. We receive only what you choose to send.</li>
      </ul>

      <h2>When you email us</h2>
      <p>
        We receive your address and what you write, and use them to reply. We don’t add you to a mailing list unless you ask.
        You can ask us to delete the conversation.
      </p>

      <h2>AI and search tools</h2>
      <p>
        This site’s public pages can be read by search engines and AI systems. Nothing you type here is published on those
        pages. If you ask a chatbot about Three Days Off, that conversation is covered by the chatbot’s own privacy terms.
      </p>

      <h2>Children</h2>
      <p>This site isn’t directed at children under 13, and we don’t knowingly collect information from them.</p>

      <h2>Your choices</h2>
      <p>
        Wherever you live, you can ask what information we hold about you, and ask us to correct or delete it. Write to{' '}
        <a href="mailto:Community@ThreeDaysOff.com?subject=Privacy">Community@ThreeDaysOff.com</a>. We may need to confirm
        that a request comes from you.
      </p>

      <h2>If this changes</h2>
      <p>
        If we start saving pledges or sending reminders, we’ll update this page first and ask for your agreement on the form
        itself. Last updated December 30, 2026.
      </p>
    </PlainPage>
  )
}
