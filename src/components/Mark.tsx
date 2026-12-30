/** The 3DO mark: a paper shade with three openings, one for each day. */
export default function Mark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="mark-glow" cx="50%" cy="68%" r="62%">
          <stop offset="0" stopColor="#fffedb" />
          <stop offset="0.4" stopColor="#f3b356" />
          <stop offset="1" stopColor="#8d4313" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill="#0a1b1f" />
      <path d="M12.6 8.5h14.8l1.7 23.2H10.9z" fill="url(#mark-glow)" />
      <path d="M16.2 12.4h1.5l-.3 15.4h-1.8zM19.2 12.4h1.6l.2 15.4h-2zM22.3 12.4h1.5l.6 15.4h-1.8z" fill="#0a1b1f" opacity="0.82" />
    </svg>
  )
}
