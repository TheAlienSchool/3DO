import type { Metadata } from 'next'
import Link from 'next/link'
import PlainPage from '@/components/PlainPage'

export const metadata: Metadata = {
  title: 'Contact | Three Days Off',
  description: 'How to reach Three Days Off about practice spaces, volunteering, press, access needs and privacy.',
}

const contacts = [
  ['Offer a practice space', 'Venues@ThreeDaysOff.com', 'Where you are, what the space is like, and what you imagine happening there.'],
  ['Volunteer or support the work', 'Community@ThreeDaysOff.com', 'What you’d like to help with, or what moved you.'],
  ['Press', 'Press@ThreeDaysOff.com', 'Your publication, your question and your deadline.'],
  ['Access needs, privacy or anything else', 'Community@ThreeDaysOff.com', 'Tell us what got in your way, or what you’d like us to do.'],
]

export default function ContactPage() {
  return (
    <PlainPage
      title="Contact"
      intro="Three Days Off is a small project, and a person reads what you send. We rest too, so a reply may take a little while."
    >
      <dl className="mt-10 divide-y divide-deep-brown/20 border-y border-deep-brown/20">
        {contacts.map(([topic, address, hint]) => (
          <div key={topic} className="py-6">
            <dt className="text-xl font-bold">{topic}</dt>
            <dd className="mt-1">
              <a href={`mailto:${address}`} className="break-words">{address}</a>
              <span className="block mt-1 text-deep-brown/80">{hint}</span>
            </dd>
          </div>
        ))}
      </dl>

      <h2>If you need help now</h2>
      <p>
        This inbox isn’t monitored around the clock, and Three Days Off isn’t medical care or crisis support. If you or someone
        else is in danger, contact your local emergency services. In the United States you can call or text 988. Elsewhere,{' '}
        <a href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">findahelpline.com</a> lists support by
        country.
      </p>

      <h2>Before you write</h2>
      <p>
        Please don’t send health details or passwords. Our <Link href="/privacy">privacy page</Link> explains what we do with
        your message.
      </p>
    </PlainPage>
  )
}
