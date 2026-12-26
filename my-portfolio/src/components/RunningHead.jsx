import { useContext, useEffect, useRef, useState } from 'react'
import { useContent } from '../i18n'
import { homePath } from '../i18n/langs'
import { focusSection } from '../lib/focusSection'
import { ContactHref } from '../lib/contactHref'
import BookCall from './BookCall'
import { Icon } from './Icons'
import LangSwitch from './LangSwitch'
import Logo from './Logo'

// The sticky header: the name on the left, sections and the one call to
// action on the right. It never hides, so "Book a free 15-min call" is always
// one tap away. On phones the sections open as a full-screen menu.
export default function RunningHead() {
  const [open, setOpen] = useState(false)
  const contactHref = useContext(ContactHref)
  const { lang, ui, navLinks } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const openButton = useRef(null)
  const closeButton = useRef(null)
  const panel = useRef(null)
  // False when the menu closes because a link was chosen: focus then goes to
  // the destination, not back to the menu button.
  const returnFocus = useRef(true)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // While the menu is open: lock the page, move focus in, keep Tab inside,
  // close on Escape, and hand focus back to the button on close.
  useEffect(() => {
    if (!open) return undefined
    const opener = openButton.current
    returnFocus.current = true
    document.body.style.overflow = 'hidden'
    const behind = ['.skip-link', '.runhead', '#main', '.colophon'].map(sel => document.querySelector(sel)).filter(Boolean)
    behind.forEach(el => el.setAttribute('inert', ''))
    closeButton.current?.focus({ preventScroll: true })
    const onKey = e => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab' || !panel.current) return
      const focusable = panel.current.querySelectorAll('a[href], button:not([disabled])')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      behind.forEach(el => el.removeAttribute('inert'))
      window.removeEventListener('keydown', onKey)
      if (returnFocus.current) opener?.focus({ preventScroll: true })
    }
  }, [open])

  // A link in the open menu: close the menu first (it makes the page inert),
  // then go to the section. A section on another page: let the browser navigate.
  const goTo = e => {
    const href = e.currentTarget.getAttribute('href')
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    // An outside link (the calendar) or another page: just close the menu.
    const [path, id] = href.split('#')
    const samePage = id && (path === '' || path === window.location.pathname) && document.getElementById(id)
    if (!samePage) {
      setOpen(false)
      return
    }
    e.preventDefault()
    returnFocus.current = false
    setOpen(false)
    requestAnimationFrame(() => {
      history.pushState(null, '', `#${id}`)
      focusSection(id)
    })
  }

  return (
    <>
      <header className="runhead" data-scrolled={scrolled}>
        <nav className="runhead__bar" aria-label="Main">
          <a href={homePath(lang)} className="runhead__title" aria-label={ui.homeLabel}>
            <Logo />
          </a>

          <div className="runhead__nav">
            {navLinks.map(link => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <LangSwitch />
          <BookCall className="btn runhead__cta" arrow={false} label={ui.ctaShort} />

          <button
            ref={openButton}
            type="button"
            className="runhead__menu"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="contents"
            aria-label={ui.menu}
          >
            <Icon name="menu" />
            <span className="runhead__menu-label">{ui.menu}</span>
          </button>
        </nav>
      </header>

      <div ref={panel} id="contents" className="contents" role="dialog" aria-modal="true" aria-label={ui.menu} data-open={open}>
        <div className="contents__top">
          <span className="label">{ui.menu}</span>
          <button ref={closeButton} type="button" className="runhead__menu" onClick={() => setOpen(false)} aria-label={ui.closeMenu}>
            <Icon name="close" />
          </button>
        </div>
        <ul className="contents__list">
          {[...navLinks, { label: ui.nav.contact, href: contactHref }].map(link => (
            <li key={link.href}>
              <a href={link.href} onClick={goTo}>
                <span className="display">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="contents__foot">
          <LangSwitch variant="list" />
          <BookCall className="btn btn-lg contents__cta" onClick={goTo} />
        </div>
      </div>
    </>
  )
}
