import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { srcSet } from './lib/media'

// Used only at build time by scripts/prerender.mjs.
export function render(page) {
  return renderToString(
    <StrictMode>
      <App page={page} />
    </StrictMode>,
  )
}

export { jsonLd, llmsTxt, pages } from './lib/seo'

// For the hero photo's <link rel="preload">: the same AVIF files the page uses.
export const heroSrcSet = srcSet('portrait', 'avif')
