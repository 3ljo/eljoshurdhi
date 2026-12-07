import { clientTypes, faqs, packages, processSteps, services, testimonials, videoAds, work } from '../../lib/siteConfig'
import { Browser } from '../Browser'
import { SectionCta } from '../BookCall'
import { Icon } from '../Icons'
import { Picture } from '../Media'
import { ReelsFeed } from '../Reels'

export function Work() {
  return (
    <section id="work" className="dept" aria-labelledby="work-title">
      <div className="wrap">
        <div className="dept-head">
          <h2 id="work-title" className="display d-xl">
            Websites, stores and ads I’ve made
          </h2>
          <p className="lead">
            Websites and video ads I’ve made. Concepts are built on licensed templates to show what your site could look like. Nothing here
            is a client project.
          </p>
        </div>
        <p className="work__swipe" aria-hidden="true">
          Swipe to see all {work.length}
          <Icon name="arrowRight" />
        </p>
        <ul className="templates work">
          {work.map(item => (
            <li key={item.slug} className="template">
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
                Open the live site
                <span className="sr-only">: {item.title}, opens in a new tab</span>
                <Icon name="arrowUpRight" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Video ads: a TikTok-style feed, right after the carousel under the hero.
export function VideoAds() {
  return (
    <section id="video-ads" className="dept" aria-labelledby="reels-title">
      <div className="wrap">
        <div className="reels-layout">
          <div className="reels-intro">
            <h2 id="reels-title" className="display d-xl">
              Video ads
            </h2>
            <p className="lead">
              30-second ads for Instagram, TikTok and Facebook. I made these to advertise my own studio. Yours would show your business.
            </p>
            <p className="reels-hint">Swipe up on the phone, or use the arrows, to watch the next one.</p>
            <SectionCta text="Want one like this for your business?" />
          </div>
          <ReelsFeed ads={videoAds} />
        </div>
      </div>
    </section>
  )
}

// What I do: one clean row per service, numbered, with a photo on the right.
const SERVICE_SIZES = '(min-width: 900px) 16rem, 100vw'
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
        <ol className="svc-list">
          {services.map((item, i) => (
            <li key={item.slug} className="svc">
              <span className="svc__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="svc__body">
                <h3>{item.title}</h3>
                <p>{item.benefit}</p>
                {item.href && (
                  <a href={item.href} className="text-link">
                    {item.linkLabel}
                    <Icon name="arrowRight" />
                  </a>
                )}
              </div>
              <div className="svc__media">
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
              </div>
            </li>
          ))}
        </ol>
        <SectionCta text="Not sure what you need? We’ll work it out on the call." />
      </div>
    </section>
  )
}

// Businesses I help: a carousel right under the hero. The cards slide past on
// their own and stop while a pointer or keyboard focus is on them. The second
// copy of the cards only makes the loop seamless, so screen readers skip it.
// With reduced motion it is a plain row you swipe or scroll sideways.
// Businesses I help: two crossing tape bands under the hero. The black one
// names the kinds of businesses (with a photo each) and slides left; the acid
// one behind it lists the services and slides right. The second copy of each
// list only makes the loop seamless, so screen readers skip it. The service
// band is decoration (the services are listed in full further down).
export function BusinessesIHelp() {
  const client = (type, i, hidden) => (
    <li
      key={type.title + (hidden ? '-copy' : '')}
      className={`tape__item ${i % 2 ? 'tape__item--outline' : ''}`}
      aria-hidden={hidden || undefined}
    >
      <Picture name={type.image.name} alt={hidden ? '' : type.image.alt} sizes="5rem" className="tape__photo" />
      <h3>{type.title}</h3>
    </li>
  )
  const serviceWords = services.map(item => item.title.replace(/ and .*/, ''))
  return (
    <section id="who" className="tapes" aria-labelledby="who-title">
      <h2 id="who-title" className="sr-only">
        Businesses I help
      </h2>
      <div className="tape tape--acid" aria-hidden="true">
        <ul className="tape__track tape__track--right">
          {[...serviceWords, ...serviceWords].map((word, i) => (
            <li key={word + i} className="tape__word">
              {word}
              <span className="tape__slash">/</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="tape tape--ink">
        <ul className="tape__track">
          {clientTypes.map((type, i) => client(type, i, false))}
          {clientTypes.map((type, i) => client(type, i, true))}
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
              <Picture
                name={pkg.image.name}
                alt={pkg.image.alt}
                sizes="(min-width: 960px) 30vw, 100vw"
                className="card-photo package__photo"
              />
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
