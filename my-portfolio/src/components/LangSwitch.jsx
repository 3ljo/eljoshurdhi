import { useEffect, useRef } from 'react'
import { useContent } from '../i18n'
import { LANGS, langByCode } from '../i18n/langs'

function Globe() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </svg>
  )
}

// Picks the language of the home page. In the header it is a small dropdown;
// in the phone menu (variant="list") it is a row of language codes.
export default function LangSwitch({ variant = 'menu' }) {
  const { lang, ui } = useContent()
  const ref = useRef(null)

  // Close the dropdown on a click outside it or on Escape.
  useEffect(() => {
    if (variant !== 'menu') return undefined
    const close = e => {
      const el = ref.current
      if (!el?.open) return
      if (e.type === 'keydown' ? e.key === 'Escape' : !el.contains(e.target)) {
        el.open = false
        if (e.type === 'keydown') el.querySelector('summary')?.focus()
      }
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', close)
    }
  }, [variant])

  const links = LANGS.map(l => (
    <li key={l.code}>
      <a href={l.path} hrefLang={l.code} lang={l.code} aria-current={l.code === lang ? 'true' : undefined}>
        {variant === 'list' ? l.code.toUpperCase() : l.name}
      </a>
    </li>
  ))

  if (variant === 'list') {
    return (
      <nav className="langs-list" aria-label={ui.language}>
        <ul>{links}</ul>
      </nav>
    )
  }
  return (
    <details ref={ref} className="langs">
      <summary aria-label={`${ui.language}: ${langByCode[lang].name}`}>
        <Globe />
        <span>{lang.toUpperCase()}</span>
      </summary>
      <ul>{links}</ul>
    </details>
  )
}
