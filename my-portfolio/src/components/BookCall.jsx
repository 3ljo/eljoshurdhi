import { useContext } from 'react'
import { ContactHref } from '../lib/contactHref'
import { useContent } from '../i18n'
import { calendarUrl } from '../lib/siteConfig'
import { Icon } from './Icons'

// The one call to action. Opens the calendar when a link is set in
// siteConfig; until then it takes the visitor to the contact form.
export default function BookCall({ className = 'btn', label, arrow = true, onClick }) {
  const { ui } = useContent()
  const external = Boolean(calendarUrl)
  const contactHref = useContext(ContactHref)
  return (
    <a
      href={external ? calendarUrl : contactHref}
      className={className}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {label ?? ui.cta}
      {external && <span className="sr-only">{ui.newTab}</span>}
      {arrow && <Icon name="arrowRight" className="btn-arrow" strokeWidth={2.4} />}
    </a>
  )
}

// Every section closes on the same next step.
export function SectionCta({ text, tone = 'ink' }) {
  return (
    <div className="section-cta">
      {text && <p>{text}</p>}
      <BookCall className={`btn btn-lg ${tone === 'light' ? 'btn-light' : ''}`} />
    </div>
  )
}
