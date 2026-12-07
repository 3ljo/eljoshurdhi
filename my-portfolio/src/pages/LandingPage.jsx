import { useContext } from 'react'
import { SectionCta } from '../components/BookCall'
import { Icon } from '../components/Icons'
import Contact from '../components/sections/Contact'
import { ContactHref } from '../lib/contactHref'
import { allLandingPages } from '../lib/landingPages'
import { packages } from '../lib/siteConfig'

// A trade page (/websites-for-salons, ...) or the Google Business Profile
// page: one H1, the trade's problems, what's included, the package that fits,
// its own FAQ and the contact form, so the call to action stays on the page.
export default function LandingPage({ page }) {
  const pkg = packages.find(p => p.slug === page.package)
  const others = allLandingPages.filter(p => p.slug !== page.slug)
  const contactHref = useContext(ContactHref)

  return (
    <main id="main">
      <section className="dept landing-hero" aria-labelledby="landing-title">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="label landing-crumbs">
            <a href="/">Home</a>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{page.short}</span>
          </nav>
          <h1 id="landing-title" className="display d-xl landing-title">
            {page.h1}
          </h1>
          <div className="landing-intro">
            {page.intro.map((text, i) => (
              <p key={text} className={i === 0 ? 'lead' : undefined}>
                {text}
              </p>
            ))}
          </div>
          <SectionCta text="Find out what your site would include, in 15 minutes." />
        </div>
      </section>

      <section className="dept dept--paper-2" aria-labelledby="problems-title">
        <div className="wrap">
          <h2 id="problems-title" className="display d-lg">
            {page.problemsTitle}
          </h2>
          <ul className="holds landing-problems">
            {page.problems.map(item => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dept" aria-labelledby="included-title">
        <div className="wrap landing-included">
          <div>
            <h2 id="included-title" className="display d-lg">
              {page.includedTitle}
            </h2>
            <ul className="price__includes landing-list">
              {page.included.map(item => (
                <li key={item}>
                  <Icon name="tick" strokeWidth={2.6} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {pkg && (
            <div className="package package--pick landing-package">
              <div className="package__head">
                <p className="display package__name">{pkg.name}</p>
                <span className="price__tag">Best fit</span>
              </div>
              <p className="package__for">{page.packageWhy}</p>
              <p className="package__price">
                <span className="price__note">From</span>
                <span className="price__amount">{pkg.price}</span>
              </p>
              <a href="/#packages" className="text-link">
                Compare all packages
                <Icon name="arrowRight" />
              </a>
            </div>
          )}
        </div>
        <div className="wrap">
          <SectionCta text="Fixed price, in writing, before any work starts." />
        </div>
      </section>

      <section className="dept dept--paper-2" aria-labelledby="landing-faq-title">
        <div className="wrap">
          <h2 id="landing-faq-title" className="display d-lg">
            {page.faqTitle}
          </h2>
          <div className="faq">
            {page.faqs.map(item => (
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

      <section className="dept" aria-labelledby="more-title">
        <div className="wrap">
          <h2 id="more-title" className="display d-md">
            More of what I do
          </h2>
          <ul className="trades">
            {others.map(p => (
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

      <Contact />
    </main>
  )
}
