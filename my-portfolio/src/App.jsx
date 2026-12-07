import Colophon from './components/Colophon'
import RunningHead from './components/RunningHead'
import Contact from './components/sections/Contact'
import CoverSpread from './components/sections/CoverSpread'
import { About, BusinessesIHelp, Faq, FixedPrice, HowItWorks, Packages, Services, Testimonials, Work } from './components/sections/Sections'
import { ContactHref } from './lib/contactHref'
import { landingBySlug } from './lib/landingPages'
import LandingPage from './pages/LandingPage'
import NotFound from './pages/NotFound'

// `page` is 'home', '404', or the slug of a landing page
// (src/lib/landingPages.js). Each is prerendered to its own HTML file.
export default function App({ page = 'home' }) {
  const landing = landingBySlug[page]
  let body
  if (page === '404') body = <NotFound />
  else if (landing) body = <LandingPage page={landing} />
  else
    body = (
      <main id="main">
        <CoverSpread />
        <Services />
        <Work />
        <BusinessesIHelp />
        <HowItWorks />
        <Packages />
        <FixedPrice />
        <About />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
    )

  return (
    <ContactHref.Provider value={page === '404' ? '/#contact' : '#contact'}>
      <div className="site">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <RunningHead />
        {body}
        <Colophon />
      </div>
    </ContactHref.Provider>
  )
}
