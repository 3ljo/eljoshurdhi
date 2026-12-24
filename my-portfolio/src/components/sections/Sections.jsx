import { useEffect, useRef } from 'react'
import { clientTypes, faqs, packages, processSteps, services, testimonials, videoAds, work } from '../../lib/siteConfig'
import { studioSrcSet } from '../../lib/media'
import { Browser } from '../Browser'
import { SectionCta } from '../BookCall'
import { Icon } from '../Icons'
import { LogoMark } from '../Logo'
import { Picture } from '../Media'
import { ReelsFeed } from '../Reels'

// A section head: the title on the left, the one-line lead on the right.
function Head({ id, eyebrow, title, lead }) {
  return (
    <div className="head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 id={id} className="display d-xl">
          {title}
        </h2>
      </div>
      {lead && <p className="lead">{lead}</p>}
    </div>
  )
}

// Who we work with: one straight black band that slides past on its own.
// The second copy only makes the loop seamless, so screen readers skip it.
export function BusinessesIHelp() {
  const item = (type, hidden) => (
    <li key={type.title + (hidden ? '-copy' : '')} className="band__item" aria-hidden={hidden || undefined}>
      <span>{type.title}</span>
      <LogoMark className="band__mark" />
    </li>
  )
  return (
    <section id="who" className="band" aria-labelledby="who-title">
      <h2 id="who-title" className="sr-only">
        Businesses we help
      </h2>
      <ul className="band__track">
        {clientTypes.map(type => item(type, false))}
        {clientTypes.map(type => item(type, true))}
      </ul>
    </section>
  )
}

const SERVICE_SIZES = '(min-width: 1100px) 22vw, (min-width: 640px) 45vw, 100vw'
export function Services() {
  return (
    <section id="services" className="sec sec--bone" aria-labelledby="services-title">
      <div className="wrap">
        <Head
          id="services-title"
          eyebrow="What we do"
          title="Everything that brings you customers"
          lead="Everything a business needs to be found, chosen and paid online. Pick one service or put several together."
        />
        <ol className="cards">
          {services.map((item, i) => (
            <li key={item.slug} className="card">
              <div className="card__media">
                {item.image.picture ? (
                  <Picture name={item.image.picture} alt={item.image.alt} sizes={SERVICE_SIZES} />
                ) : (
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                    width="640"
                    height="480"
                    style={{ objectPosition: item.image.pos }}
                  />
                )}
                <span className="card__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.benefit}</p>
              {item.href && (
                <a href={item.href} className="text-link">
                  {item.linkLabel}
                  <Icon name="arrowRight" />
                </a>
              )}
            </li>
          ))}
        </ol>
        <SectionCta text="Not sure what you need? We’ll work it out on the call." />
      </div>
    </section>
  )
}

export function VideoAds() {
  return (
    <section id="video-ads" className="sec sec--ink on-ink" aria-labelledby="reels-title">
      <div className="wrap reels-layout">
        <div className="reels-intro">
          <p className="eyebrow">Video ads</p>
          <h2 id="reels-title" className="display d-xl">
            Ads that stop the scroll
          </h2>
          <p className="lead">
            30-second ads for Instagram, TikTok and Facebook. I made these to advertise my own studio. Yours would show your business.
          </p>
          <p className="reels-hint">Swipe up on the phone, or use the arrows, to watch the next one.</p>
          <SectionCta text="Want one like this for your business?" tone="light" />
        </div>
        <ReelsFeed ads={videoAds} />
      </div>
    </section>
  )
}

// Drifts the row of sites sideways forever. The list is rendered twice, so
// when the first copy has scrolled past, jumping back by its width is seamless.
// Hover, touch, focus or a wheel pauses it; it picks up again from wherever
// the visitor left it. Off with reduced motion.
function useEndlessScroll(ref) {
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    el.classList.add('work--auto')
    const SPEED = 45 // px per second
    let pos = el.scrollLeft
    let last = performance.now()
    let held = 0
    let visible = true
    let raf
    let resume

    const loopWidth = () => {
      const items = el.children
      const half = items.length / 2
      return half ? items[half].offsetLeft - items[0].offsetLeft : 0
    }
    const tick = now => {
      const dt = Math.min(now - last, 64)
      last = now
      const w = loopWidth()
      if (held || !visible) {
        if (w && el.scrollLeft >= w) el.scrollLeft -= w
        pos = el.scrollLeft
      } else if (w) {
        pos += (SPEED * dt) / 1000
        if (pos >= w) pos -= w
        el.scrollLeft = pos
      }
      raf = requestAnimationFrame(tick)
    }
    const hold = () => {
      clearTimeout(resume)
      held = 1
    }
    const release = (delay = 1200) => {
      clearTimeout(resume)
      resume = setTimeout(() => (held = 0), delay)
    }
    const onWheel = () => {
      hold()
      release(1500)
    }
    const onEnter = e => e.pointerType === 'mouse' && hold()
    const onLeave = e => e.pointerType === 'mouse' && release(300)
    const onDown = () => hold()
    const onUp = () => release()
    const onFocusIn = () => hold()
    const onFocusOut = () => release()
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(el)

    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('touchstart', onDown, { passive: true })
    el.addEventListener('touchend', onUp)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('wheel', onWheel, { passive: true })
    el.addEventListener('focusin', onFocusIn)
    el.addEventListener('focusout', onFocusOut)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resume)
      io.disconnect()
      el.classList.remove('work--auto')
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('touchstart', onDown)
      el.removeEventListener('touchend', onUp)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('focusin', onFocusIn)
      el.removeEventListener('focusout', onFocusOut)
    }
  }, [ref])
}

function WorkItem({ item, copy }) {
  return (
    <li className="work__item" aria-hidden={copy || undefined}>
      <Browser
        url={item.href.split('?')[0]}
        shot={item.shot}
        alt={copy ? '' : `Screenshot of the ${item.title.toLowerCase()} ${item.kind === 'concept' ? 'concept' : 'site'}`}
        sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 85vw"
      />
      <div className="work__body">
        <p className="work__niche">{item.business}</p>
        <h3>{item.title}</h3>
        <p>{item.does}</p>
        <p className="work__note">{item.note}</p>
        <a
          href={item.href}
          target="_blank"
          // Template demos are someone else's page: don't pass ranking to them.
          rel={item.kind === 'concept' ? 'nofollow noopener noreferrer' : 'noopener noreferrer'}
          className="text-link"
          tabIndex={copy ? -1 : undefined}
        >
          Open the live site
          <span className="sr-only">: {item.title}, opens in a new tab</span>
          <Icon name="arrowUpRight" />
        </a>
      </div>
    </li>
  )
}

export function Work() {
  const row = useRef(null)
  useEndlessScroll(row)
  return (
    <section id="work" className="sec sec--sand" aria-labelledby="work-title">
      <div className="wrap">
        <Head
          id="work-title"
          eyebrow="Work"
          title="Websites I’ve built"
          lead="Concepts are built on licensed templates to show what your site could look like. Nothing here is a client project."
        />
        <p className="work__swipe" aria-hidden="true">
          {work.length} sites · hover or tap to stop
          <Icon name="arrowRight" />
        </p>
        <ul className="work" ref={row}>
          {work.map(item => (
            <WorkItem key={item.slug} item={item} />
          ))}
          {work.map(item => (
            <WorkItem key={`${item.slug}-copy`} item={item} copy />
          ))}
        </ul>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="sec sec--studio" aria-labelledby="how-title">
      <div className="wrap how">
        <figure className="how__photo">
          <img
            src="/media/studio/think-960.webp"
            srcSet={studioSrcSet('think')}
            sizes="(min-width: 960px) 36vw, 100vw"
            alt="Eljo in the leather chair, thinking"
            width="1520"
            height="2688"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div>
          <p className="eyebrow">How it works</p>
          <h2 id="how-title" className="display d-xl">
            Three steps. No guesswork.
          </h2>
          <ol className="steps">
            {processSteps.map((step, i) => (
              <li key={step.title}>
                <span className="steps__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
          <SectionCta text="Step one takes 15 minutes." />
        </div>
      </div>
    </section>
  )
}

// A package card's button picks the package in the contact form below.
const choosePackage = slug => () => window.dispatchEvent(new CustomEvent('choose-package', { detail: slug }))

export function Packages() {
  return (
    <section id="packages" className="sec sec--bone" aria-labelledby="packages-title">
      <div className="wrap">
        <Head
          id="packages-title"
          eyebrow="Packages"
          title="Website packages"
          lead="Pick where your business is today. We agree the price on a free call and fix it in writing before any work starts."
        />
        <ul className="packages">
          {packages.map(pkg => (
            <li key={pkg.slug} className={`package ${pkg.recommended ? 'package--pick on-ink' : ''}`}>
              <Picture name={pkg.image.name} alt={pkg.image.alt} sizes="(min-width: 960px) 30vw, 100vw" className="package__photo" />
              <div className="package__head">
                <h3 className="display package__name">{pkg.name}</h3>
                {pkg.recommended && <span className="tag">Recommended</span>}
              </div>
              <p className="package__for">{pkg.forWho}</p>
              <ul className="ticks">
                {pkg.includes.map(item => (
                  <li key={item}>
                    <Icon name="tick" strokeWidth={2.6} />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/#contact" onClick={choosePackage(pkg.slug)} className={`btn package__btn ${pkg.recommended ? 'btn-light' : ''}`}>
                Ask about {pkg.name}
                <Icon name="arrowRight" className="btn-arrow" />
              </a>
            </li>
          ))}
        </ul>
        <div className="quote">
          <p>Need social media, ads, video or AI tools? Ask for a custom quote.</p>
          <a href="/#contact" onClick={choosePackage('custom')} className="btn btn-lg btn-line">
            Ask for a custom quote
            <Icon name="arrowRight" className="btn-arrow" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="sec sec--sand" aria-labelledby="reviews-title">
      <div className="wrap">
        <Head id="reviews-title" eyebrow="Clients" title="What clients say" />
        <ul className="quotes">
          {testimonials.map(t => (
            <li key={t.name}>
              <blockquote>
                <p className="quotes__text">“{t.quote}”</p>
              </blockquote>
              <p>
                <strong>{t.name}</strong>, {t.business}
              </p>
            </li>
          ))}
        </ul>
        <SectionCta />
      </div>
    </section>
  )
}

export function Faq({ items = faqs, title = 'Questions, answered', id = 'faq' }) {
  return (
    <section id={id} className="sec sec--sand" aria-labelledby={`${id}-title`}>
      <div className="wrap faq-layout">
        <div className="faq-layout__head">
          <p className="eyebrow">FAQ</p>
          <h2 id={`${id}-title`} className="display d-xl">
            {title}
          </h2>
          <p className="lead">Straight answers. Anything else, ask on the call.</p>
        </div>
        <div className="faq">
          {items.map(item => (
            <details key={item.question}>
              <summary>
                <span>{item.question}</span>
                <Icon name="close" className="faq__icon" strokeWidth={2.4} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
