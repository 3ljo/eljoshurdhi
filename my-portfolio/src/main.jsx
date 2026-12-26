import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/anton/400.css'
import '@fontsource/mulish/500.css'
import '@fontsource/mulish/600.css'
import '@fontsource/mulish/700.css'
import '@fontsource/mulish/800.css'
import '@fontsource/mulish/900.css'
import './index.css'
import App from './App.jsx'
import { langFromPath } from './i18n/langs'

// The hero animates only when scripts run; without JS everything is simply there.
document.documentElement.classList.add('js-motion')

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App page={root.dataset.page} lang={root.dataset.lang || langFromPath(window.location.pathname)} />
  </StrictMode>
)

// The build prerenders every page to HTML (scripts/prerender.mjs), so search
// engines and link previews see the full content; React then takes it over.
// The dev server serves an empty root, so it renders from scratch.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
