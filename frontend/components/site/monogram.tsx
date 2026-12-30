/** A Y whose fork holds an O: a person with raised arms, and a junction on a line. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" className={className} aria-hidden="true" focusable="false">
      <path d="M4 9 16 22.5 28 9M16 22.5V31" fill="none" stroke="currentColor" strokeWidth="4.2" />
      <circle cx="16" cy="7.4" r="4.7" fill="none" stroke="var(--signal)" strokeWidth="3.8" />
    </svg>
  )
}
