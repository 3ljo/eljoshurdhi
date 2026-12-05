import { calendarUrl, primaryCta } from '../lib/siteConfig'
import { Icon } from './Icons'

// The one call to action. Opens the calendar when a link is set in
// siteConfig; until then it takes the visitor to the contact form.
export default function BookCall({ className = 'btn', label = primaryCta, arrow = true, onClick }) {
  const external = Boolean(calendarUrl)
  return (
    <a
      href={external ? calendarUrl : '/#contact'}
      className={className}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
      {arrow && <Icon name="arrowRight" className="btn-arrow" strokeWidth={2.4} />}
    </a>
  )
}

// Every section closes on the same next step.
export function SectionCta({ text, tone = 'ink' }) {
  return (
    <div className="section-cta">
      {text && <p>{text}</p>}
      <BookCall className={`btn btn-lg ${tone === 'acid' ? 'btn-acid' : ''}`} />
    </div>
  )
}
