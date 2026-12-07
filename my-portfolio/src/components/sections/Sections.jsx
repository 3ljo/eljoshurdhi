import { useContext, useState } from 'react'
import { ContactHref } from '../../lib/contactHref'
import { landingPages } from '../../lib/landingPages'
import { about, clientTypes, faqs, packages, processSteps, promise, services, testimonials, videoAds, work } from '../../lib/siteConfig'
import { Browser } from '../Browser'
import { SectionCta } from '../BookCall'
import { Icon } from '../Icons'
import { Picture } from '../Media'

export function Work() {
  return (
    <section id="work" className="dept" aria-labelledby="work-title">
      <div className="wrap">
        <div className="dept-head">
          <h2 id="work-title" className="display d-xl">
            Websites, stores and ads I’ve made
          </h2>
          <p className="lead">
            Websites and video ads I’ve made. Concepts are built on licensed templates to show what your site could look like. Nothing here is a client project.
          </p>
        </div>
        <ul className="templates work">
          {work.map(item => (
            <li key={item.slug} className="template">
              <span className={`work__tag work__tag--${item.kind}`}>{item.kind === 'concept' ? 'Concept' : 'Live project'}</span>
              <h3>{item.title}</h3>
              <span className="niche">{item.business}</span>
              <p>{item.does}</p>
              <p className="work__note">{item.note}</p>
              <Browser
                url={item.href.split('?')[0]}
                shot={item.shot}
                alt={`Screenshot of the ${item.title.toLowerCase()} ${item.kind === 'concept' ? 'concept' : 'site'}`}
                sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 100vw"
              />
              <a
                href={item.href}
                target="_blank"
                // Template demos are someone else's page: don't pass ranking to them.
                rel={item.kind === 'concept' ? 'nofollow noopener noreferrer' : 'noopener noreferrer'}
                className="text-link work__link"
              >
                {item.kind === 'concept' ? 'View the concept' : 'Open the live site'}
                <span className="sr-only">: {item.title}, opens in a new tab</span>
                <Icon name="arrowUpRight" />
              </a>
            </li>
          ))}
        </ul>
        <h3 id="ads-title" className="display d-lg work__subhead">
          Video ads
        </h3>
        <p className="lead">30-second ads for Instagram, TikTok and Facebook. I made these to advertise my own studio. Yours would show your business.</p>
        <ul className="ads" aria-labelledby="ads-title">
          {videoAds.map(ad => (
            <AdCard key={ad.slug} ad={ad} />
          ))}
        </ul>
        <SectionCta text="Want one like this for your business?" />
      </div>
    </section>
  )
}

// A vertical ad: the still first, the video (with sound and controls) only
// after a tap, so nothing heavy loads until someone asks for it.
function AdCard({ ad }) {
  const [playing, setPlaying] = useState(false)
  return (
    <li className="ad">
      <div className="ad__frame">
        {playing ? (
          <video
            src={`/media/ads/${ad.slug}.mp4`}
            poster={`/media/ads/${ad.slug}.jpg`}
            controls
            autoPlay
            playsInline
            aria-label={`“${ad.title}”, 30-second video ad`}
          />
        ) : (
          <button
            type="button"
            className="ad__play"
            onClick={() => setPlaying(true)}
            aria-label={`Play “${ad.title}”, a 30-second video ad for Eljo Shurdhi’s studio, with sound`}
          >
            <img
              src={`/media/ads/${ad.slug}.jpg`}
              alt={`Still from “${ad.title}”, a 30-second vertical video ad`}
              width="540"
              height="960"
              loading="lazy"
              decoding="async"
            />
            <span className="ad__icon" aria-hidden="true">
              <Icon name="play" strokeWidth={2.4} />
            </span>
          </button>
        )}
      </div>
      <h4>{ad.title}</h4>
      <p>{ad.about}</p>
    </li>
  )
}

// What I do: one card per service, near the top of the page. The cards
// alternate dark and acid, in a checkerboard on the four-column grid.
const SERVICE_TONES = ['ink', 'acid', 'ink', 'acid', 'acid', 'ink', 'acid', 'ink']
const SERVICE_SIZES = '(min-width: 1100px) 22vw, (min-width: 640px) 45vw, 100vw'
export function Services() {
  return (
    <section id="services" className="dept dept--paper-2" aria-labelledby="services-title">
      <div className="wrap">
        <div className="dept-head">
          <h2 id="services-title" className="display d-xl">
            What I do
          </h2>
          <p className="lead">Everything a business needs to be found, chosen and paid online. Pick one service or put several together.</p>
        </div>
        <ul className="services">
          {services.map((item, i) => (
            <li key={item.slug} className={`service service--${SERVICE_TONES[i % SERVICE_TONES.length]}`}>
              <div className="service__media">
                {item.image.picture ? (
                  <Picture name={item.image.picture} alt={item.image.alt} sizes={SERVICE_SIZES} />
                ) : (
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                    width="640"
                    height="400"
                    style={{ objectPosition: item.image.pos }}
                  />
                )}
                <span className="service__num" aria-hidden="true">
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
        </ul>
        <SectionCta text="Not sure what you need? We’ll work it out on the call." />
      </div>
    </section>
  )
}

// Businesses I help: the kinds of clients, then the trade pages as examples,
// then a way in for everyone else.
export function BusinessesIHelp() {
  const contactHref = useContext(ContactHref)
  return (
    <section id="who" className="dept" aria-labelledby="who-title">
      <div className="wrap">
        <div className="dept-head">
          <h2 id="who-title" className="display d-xl">
            Businesses I help
          </h2>
          <p className="lead">Local or online, just starting or already selling. If people find you online, I can help more of them become customers.</p>
        </div>
        <ul className="holds clients">
          {clientTypes.map(type => (
            <li key={type.title}>
              <h3>{type.title}</h3>
              <p>{type.description}</p>
            </li>
          ))}
        </ul>
        <h3 className="label trades__label">Examples: websites for local trades</h3>
        <ul className="trades">
          {landingPages.map(p => (
            <li key={p.slug}>
              <a href={`/${p.slug}`}>
                {p.short}
                <Icon name="arrowRight" />
              </a>
            </li>
          ))}
          <li>
            <a href={contactHref} className="trades__any">
              Any other business
              <Icon name="arrowRight" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="dept dept--acid" aria-labelledby="how-title">
      <div className="wrap feature">
        <div className="feature__photo">
          <Picture name="laptop" alt="Eljo working on a laptop" sizes="(min-width: 960px) 42vw, 100vw" />
        </div>
        <div>
          <h2 id="how-title" className="display d-xl">
            How it works
          </h2>
          <ol className="steps">
            {processSteps.map((step, i) => (
              <li key={step.title}>
                <span className="num" aria-hidden="true">
                  {i + 1}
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
    <section id="packages" className="dept dept--paper-2" aria-labelledby="packages-title">
      <div className="wrap">
        <div className="dept-head">
          <h2 id="packages-title" className="display d-xl">
            Website packages and pricing
          </h2>
          <p className="lead">Three website packages. Pick where your business is today. Your final price is confirmed on the call.</p>
        </div>
        <ul className="packages">
          {packages.map(pkg => (
            <li key={pkg.slug} className={`package ${pkg.recommended ? 'package--pick' : ''}`}>
              <p className="label package__kind">Website package</p>
              <div className="package__head">
                <h3 className="display package__name">{pkg.name}</h3>
                {pkg.recommended && <span className="price__tag">Recommended</span>}
              </div>
              <p className="package__for">{pkg.forWho}</p>
              <p className="package__price">
                <span className="price__note">From</span>
                <span className="price__amount">{pkg.price}</span>
              </p>
              <ul className="price__includes">
                {pkg.includes.map(item => (
                  <li key={item}>
                    <Icon name="tick" strokeWidth={2.6} />
                    {item}
                  </li>
                ))}
              </ul>
              <a href="/#contact" onClick={choosePackage(pkg.slug)} className={`btn package__btn ${pkg.recommended ? '' : 'btn-acid'}`}>
                Ask about {pkg.name}
                <Icon name="arrowRight" className="btn-arrow" />
              </a>
            </li>
          ))}
        </ul>
        <p className="packages__note">
          Prices are starting points. Your final price is confirmed on the call and fixed in writing before any work starts.
        </p>
        <div className="section-cta custom-quote">
          <p>Need social media, ads, video or AI tools? Ask for a custom quote.</p>
          <a href="/#contact" onClick={choosePackage('custom')} className="btn btn-lg btn-acid">
            Ask for a custom quote
            <Icon name="arrowRight" className="btn-arrow" />
          </a>
        </div>
        <SectionCta text="Not sure which one fits? We’ll tell you on the call." />
      </div>
    </section>
  )
}

export function FixedPrice() {
  return (
    <section className="dept dept--ink on-ink" aria-labelledby="promise-title">
      <div className="wrap dept-head promise">
        <div>
          <h2 id="promise-title" className="display d-xl" style={{ color: 'var(--acid)' }}>
            {promise.title}
          </h2>
          <p className="lead" style={{ marginTop: '1.25rem', maxWidth: '46ch', color: 'var(--on-ink)' }}>
            {promise.body}
          </p>
        </div>
        <ul className="holds" style={{ marginTop: 0, gridTemplateColumns: '1fr' }}>
          {promise.points.map(point => (
            <li key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.description}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap">
        <SectionCta tone="acid" />
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="dept" aria-labelledby="about-title">
      <div className="wrap about">
        <div className="about__photo">
          <Picture
            name="portrait"
            alt="Eljo Shurdhi, arms crossed, in a black t-shirt"
            sizes="(min-width: 900px) 34vw, 100vw"
            style={{ objectPosition: '62% 30%' }}
          />
        </div>
        <div>
          <h2 id="about-title" className="display d-xl">
            {about.title}
          </h2>
          <div className="about__bio">
            {about.paragraphs.map(text => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <SectionCta text="Talk to me directly." />
        </div>
      </div>
    </section>
  )
}

// Hidden until there is at least one real testimonial in siteConfig.
export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <section className="dept dept--acid" aria-labelledby="reviews-title">
      <div className="wrap">
        <h2 id="reviews-title" className="display d-xl">
          What clients say
        </h2>
        <ul className="holds">
          {testimonials.map(t => (
            <li key={t.name}>
              <blockquote>
                <p className="testimonial__quote">“{t.quote}”</p>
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

export function Faq() {
  return (
    <section id="faq" className="dept dept--paper-2" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="dept-head">
          <h2 id="faq-title" className="display d-xl">
            FAQ: working with me
          </h2>
          <p className="lead">Straight answers. Anything else, ask on the call.</p>
        </div>
        <div className="faq">
          {faqs.map(item => (
            <details key={item.question}>
              <summary>
                <span>{item.question}</span>
                <Icon name="close" className="faq__icon" strokeWidth={2.4} />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
        <SectionCta />
      </div>
    </section>
  )
}

