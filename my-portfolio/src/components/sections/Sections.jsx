import { about, faqs, packages, processSteps, promise, testimonials, work } from '../../lib/siteConfig'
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
            Work
          </h2>
          <p className="lead">
            Two concepts and one live project. Concepts are built on licensed templates to show what your site could look like. They are not client sites.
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
              <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-link work__link">
                {item.kind === 'concept' ? 'View the concept' : 'Open the live site'}
                <span className="sr-only">: {item.title}, opens in a new tab</span>
                <Icon name="arrowUpRight" />
              </a>
            </li>
          ))}
        </ul>
        <SectionCta text="Want one like this for your business?" />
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
            Packages
          </h2>
          <p className="lead">Pick where your business is today. Your final price is confirmed on the call.</p>
        </div>
        <ul className="packages">
          {packages.map(pkg => (
            <li key={pkg.slug} className={`package ${pkg.recommended ? 'package--pick' : ''}`}>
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
            Questions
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

