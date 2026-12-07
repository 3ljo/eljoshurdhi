// Runs after `vite build`. Renders every page to static HTML, so the content
// is in the file itself: search engines, AI crawlers, link previews
// (WhatsApp, Facebook, LinkedIn, iMessage) and visitors without JavaScript all
// see it. Each page gets its own title, description, canonical URL, link
// preview tags and JSON-LD. Also writes a real 404 page, robots.txt,
// sitemap.xml and llms.txt.
//
// The site's address is one setting: VITE_SITE_URL (.env or the Vercel
// environment). Change it there and every URL below follows.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const env = { ...loadEnv('production', root, 'VITE_'), ...process.env }
const siteUrl = (env.VITE_SITE_URL || '').replace(/\/+$/, '')
if (!/^https:\/\//.test(siteUrl)) throw new Error('Set VITE_SITE_URL (e.g. https://eljoshurdhi.vercel.app) in .env or the environment.')

const { render, pages, jsonLd, llmsTxt, heroSrcSet } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('index.html has no empty #root to fill.')
const HEAD_MARK = '<!-- JSON-LD, preloads and per-page tags are added by scripts/prerender.mjs -->'
if (!template.includes(HEAD_MARK)) throw new Error('index.html is missing the head marker.')

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
// JSON inside <script>: never let a "</script" in the data close the tag.
const ldScript = data => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

// The display font sets the hero headline (the largest text on screen), so
// fetch it with the HTML instead of after the CSS.
const anton = fs.readdirSync(path.join(dist, 'assets')).find(f => /^anton-latin-400-normal.*\.woff2$/.test(f))
if (!anton) throw new Error('Could not find the Anton font file in dist/assets.')
const fontPreload = `<link rel="preload" href="/assets/${anton}" as="font" type="font/woff2" crossorigin />`
// The home page's hero photo is the largest thing on screen on load.
const heroPreload = `<link rel="preload" as="image" type="image/avif" imagesrcset="${heroSrcSet}" imagesizes="(min-width: 1024px) 50vw, 100vw" fetchpriority="high" />`

const setMeta = (html, attr, key, value) => {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`index.html has no <meta ${attr}="${key}">`)
  return html.replace(re, `$1${esc(value)}$2`)
}

function pageHtml(page) {
  const url = page.path === '/' ? `${siteUrl}/` : `${siteUrl}${page.path}`
  let html = template
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`)
  html = setMeta(html, 'name', 'description', page.description)
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  html = setMeta(html, 'property', 'og:url', url)
  html = setMeta(html, 'property', 'og:title', page.ogTitle)
  html = setMeta(html, 'property', 'og:description', page.ogDescription)
  html = setMeta(html, 'name', 'twitter:title', page.ogTitle)
  html = setMeta(html, 'name', 'twitter:description', page.ogDescription)
  const head = [fontPreload, ...(page.id === 'home' ? [heroPreload] : []), ldScript(jsonLd(page.id, siteUrl))].join('\n    ')
  html = html.replace(HEAD_MARK, head)
  const dataPage = page.id === 'home' ? '' : ` data-page="${page.id}"`
  return html.replace('<div id="root"></div>', `<div id="root"${dataPage}>${render(page.id)}</div>`)
}

// Home is dist/index.html; every other page is dist/<slug>.html, served at
// /<slug> because vercel.json has cleanUrls.
for (const page of pages) {
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
  fs.writeFileSync(path.join(dist, file), pageHtml(page))
}

// 404: Vercel serves dist/404.html, with a 404 status, for any unknown path.
const notFound = template
  .replace(/<title>[^<]*<\/title>/, '<title>Page not found · Eljo Shurdhi</title>\n    <meta name="robots" content="noindex" />')
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace(HEAD_MARK, '')
  .replace('<div id="root"></div>', `<div id="root" data-page="404">${render('404')}</div>`)
fs.writeFileSync(path.join(dist, '404.html'), notFound)

// Everyone may crawl everything, AI crawlers included (named so it's explicit).
fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *
Allow: /

# AI search and assistants are welcome too.
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Google-Extended
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`,
)

const today = new Date().toISOString().slice(0, 10)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(p => `  <url>\n    <loc>${p.path === '/' ? `${siteUrl}/` : `${siteUrl}${p.path}`}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`,
)

fs.writeFileSync(path.join(dist, 'llms.txt'), llmsTxt(siteUrl))

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered ${pages.length} pages and 404.html; wrote robots.txt, sitemap.xml and llms.txt for ${siteUrl}`)
