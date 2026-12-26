import Colophon from './components/Colophon'
import RunningHead from './components/RunningHead'
import Contact from './components/sections/Contact'
import CoverSpread from './components/sections/CoverSpread'
import { BusinessesIHelp, Faq, HowItWorks, Packages, Services, Testimonials, VideoAds, Work } from './components/sections/Sections'
import { LangContext, contentFor } from './i18n'
import { ContactHref } from './lib/contactHref'
import { landingBySlug } from './lib/landingPages'
import LandingPage from './pages/LandingPage'
import NotFound from './pages/NotFound'

// `page` is 'home', '404', or the slug of a landing page
// (src/lib/landingPages.js). Each is prerendered to its own HTML file.
// `lang` is the home page's language (src/i18n/langs.js); the landing pages
// and the 404 are English.
export default function App({ page = 'home', lang = 'en' }) {
  const landing = landingBySlug[page]
  let body
  if (page === '404') body = <NotFound />
  else if (landing) body = <LandingPage page={landing} />
  else
    body = (
      <main id="main">
        <CoverSpread />
        <BusinessesIHelp />
        <VideoAds />
        <Services />
        <Work />
        <HowItWorks />
        <Packages />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
    )

  return (
    <LangContext.Provider value={lang}>
    <ContactHref.Provider value={page === '404' ? '/#contact' : '#contact'}>
      <div className="site">
        <a href="#main" className="skip-link">
          {contentFor(lang).ui.skip}
        </a>
        <RunningHead />
        {body}
        <Colophon />
      </div>
    </ContactHref.Provider>
    </LangContext.Provider>
  )
}
