import { SOURCES } from '@/lib/sources'

/** The research behind the practice: what was found, how far it reaches, and where to read it. */
export default function Sources() {
  return (
    <ul className="grid md:grid-cols-2 gap-x-12 md:col-span-2 text-left">
      {SOURCES.map((source) => (
        <li key={source.url} className="border-t border-deep-brown/20 py-6">
          <h3 className="text-lg font-semibold mb-2">{source.topic}</h3>
          <p className="mb-2">{source.finding}</p>
          <p className="mb-2 text-deep-brown/80">
            <strong>How far it reaches:</strong> {source.reach}
          </p>
          <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sage-green font-medium underline">
            {source.cite}
          </a>
        </li>
      ))}
    </ul>
  )
}
