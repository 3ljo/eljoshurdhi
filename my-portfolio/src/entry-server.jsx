import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { studioSrcSet } from './lib/media'

// Used only at build time by scripts/prerender.mjs.
export function render(page, lang = 'en') {
  return renderToString(
    <StrictMode>
      <App page={page} lang={lang} />
    </StrictMode>,
  )
}

export { jsonLd, llmsTxt, pages } from './lib/seo'

// For the hero photo's <link rel="preload">: the same files the page uses.
export const heroSrcSet = studioSrcSet('hero')
