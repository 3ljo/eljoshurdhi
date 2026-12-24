import { SectionCta } from '../components/BookCall'
import { Icon } from '../components/Icons'
import { Picture } from '../components/Media'
import Contact from '../components/sections/Contact'
import { Faq } from '../components/sections/Sections'
import { packages } from '../lib/siteConfig'

// A trade page (/websites-for-salons, ...) or the Google Business Profile
// page: one H1, the trade's problems, what's included, the package that fits,
// its own FAQ and the contact form, so the call to action stays on the page.
export default function LandingPage({ page }) {
  const pkg = packages.find(p => p.slug === page.package)

  return (
    <main id="main">
      <section className="sec sec--studio landing-hero" aria-labelledby="landing-title">
        <div className="wrap landing-hero__grid">
          <div>
            <nav aria-label="Breadcrumb" className="eyebrow landing-crumbs">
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
          <Picture
            name={page.image.name}
            alt={page.image.alt}
            sizes="(min-width: 900px) 40vw, 100vw"
            eager
            className="landing-hero__photo"
          />
        </div>
      </section>

      <section className="sec sec--bone" aria-labelledby="problems-title">
        <div className="wrap">
          <h2 id="problems-title" className="display d-lg">
            {page.problemsTitle}
          </h2>
          <ul className="quotes landing-problems">
            {page.problems.map(item => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec sec--sand" aria-labelledby="included-title">
        <div className="wrap landing-included">
          <div>
            <h2 id="included-title" className="display d-lg">
              {page.includedTitle}
            </h2>
            <ul className="ticks landing-list">
              {page.included.map(item => (
                <li key={item}>
                  <Icon name="tick" strokeWidth={2.6} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          {pkg && (
            <div className="package package--pick on-ink landing-package">
              <div className="package__head">
                <p className="display package__name">{pkg.name}</p>
                <span className="tag">Best fit</span>
              </div>
              <p className="package__for">{page.packageWhy}</p>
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

      <Faq items={page.faqs} title={page.faqTitle} id="landing-faq" />

      <Contact />
    </main>
  )
}
