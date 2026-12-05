import Colophon from './components/Colophon'
import RunningHead from './components/RunningHead'
import Contact from './components/sections/Contact'
import CoverSpread from './components/sections/CoverSpread'
import { About, Faq, FixedPrice, HowItWorks, Packages, Testimonials, Work } from './components/sections/Sections'
import NotFound from './pages/NotFound'

// One page, every section ending in the same next step. `page` is '404' only
// for the prerendered not-found page.
export default function App({ page = 'home' }) {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <RunningHead />
      {page === '404' ? (
        <NotFound />
      ) : (
        <main id="main">
          <CoverSpread />
          <Work />
          <HowItWorks />
          <Packages />
          <FixedPrice />
          <About />
          <Testimonials />
          <Faq />
          <Contact />
        </main>
      )}
      <Colophon />
    </div>
  )
}
