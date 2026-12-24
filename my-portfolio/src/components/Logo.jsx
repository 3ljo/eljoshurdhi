// The Eljo Digitals mark: a square-cut E whose middle bar is the chair-leather brown.
// The black bars take currentColor, so the mark works on paper and on ink.
export function LogoMark({ className = '', title }) {
  return (
    <svg
      className={className}
      viewBox="0 0 50 50"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path fill="currentColor" d="M0 0h50v10H10v10H0zM0 30h10v10h40v10H0z" />
      <rect x="0" y="20" width="43" height="10" fill="var(--acid-deep)" />
    </svg>
  )
}

// Mark + wordmark, side by side, for the running head and the footer.
export default function Logo({ className = '' }) {
  return (
    <span className={`logo ${className}`}>
      <LogoMark className="logo__mark" />
      <span className="logo__type">
        <span className="logo__name">Eljo</span>
        <span className="logo__sub">Digitals</span>
      </span>
    </span>
  )
}
