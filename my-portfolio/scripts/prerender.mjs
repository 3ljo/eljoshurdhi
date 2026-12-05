// Runs after `vite build`. Renders the page to static HTML, so the content is
// in the file itself: search engines, link previews (WhatsApp, Facebook,
// LinkedIn, iMessage) and visitors without JavaScript all see it. Also writes
// a real 404 page, robots.txt and sitemap.xml for the site's URL.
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

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('index.html has no empty #root to fill.')

// Home
fs.writeFileSync(path.join(dist, 'index.html'), template.replace('<div id="root"></div>', `<div id="root">${render('home')}</div>`))

// 404: Vercel serves dist/404.html, with a 404 status, for any unknown path.
const notFound = template
  .replace(/<title>[^<]*<\/title>/, '<title>Page not found · Eljo Shurdhi</title>\n    <meta name="robots" content="noindex" />')
  .replace(/\s*<link rel="canonical"[^>]*>/, '')
  .replace('<div id="root"></div>', `<div id="root" data-page="404">${render('404')}</div>`)
fs.writeFileSync(path.join(dist, '404.html'), notFound)

fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
  </url>
</urlset>
`,
)

fs.rmSync(ssrDir, { recursive: true, force: true })
console.log(`Prerendered index.html and 404.html; wrote robots.txt and sitemap.xml for ${siteUrl}`)
