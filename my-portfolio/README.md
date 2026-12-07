# Eljo Shurdhi: website

A one-page site for a small digital marketing studio that brings US local businesses more bookings, calls and customers.

- **Stack:** React 19, Vite, Tailwind CSS 4, deployed on Vercel.
- **Build:** `npm run build` makes a normal Vite build, then prerenders the page to static HTML (`scripts/prerender.mjs`). Search engines and link previews get the full content without running JavaScript. The build also writes `404.html`, `robots.txt` and `sitemap.xml`.
- **Copy and settings:** almost everything lives in `src/lib/siteConfig.js`.

## Before you go live: fill these in

| What | Where | Until it's set |
| --- | --- | --- |
| Calendar link for the free 15-min call (Cal.com or Calendly) | `calendarUrl` in `src/lib/siteConfig.js` | "Book a free 15-min call" scrolls to the contact form |
| Web3Forms access key (free, from web3forms.com) | `VITE_WEB3FORMS_KEY` in `.env` **and** in Vercel → Settings → Environment Variables | The form opens the visitor's email app instead |
| Instagram link | `socials.instagram` in `siteConfig.js` | Not shown anywhere |
| LinkedIn (swap for a company page if you make one) | `socials.linkedin` | Your personal profile is shown |
| Real testimonials | `testimonials` in `siteConfig.js` | The section stays hidden |
| Items marked `CONFIRM` (package scope, payment terms, call hours, bio) | `siteConfig.js` | Draft copy is shown, so check it |

## Connect a custom domain on Vercel

1. Buy the domain (Namecheap, Cloudflare, GoDaddy or Vercel itself).
2. In Vercel, open the project → **Settings → Domains** → **Add**. Type `yourdomain.com` and confirm. When Vercel asks, add `www.yourdomain.com` too and redirect it to `yourdomain.com` (or the other way round).
3. Vercel shows the DNS records to create. At your domain registrar's DNS settings, add exactly what Vercel shows. Usually that's:
   - an **A** record for `@` pointing to Vercel's IP address (shown on the Domains page), and
   - a **CNAME** record for `www` pointing to the target Vercel shows (e.g. `cname.vercel-dns.com`).

   Or switch the domain's nameservers to Vercel's if you prefer Vercel to manage DNS.
4. Wait until the domain shows **Valid Configuration** in Vercel (minutes, sometimes a few hours). HTTPS is set up automatically.
5. Tell the site its new address: set `VITE_SITE_URL=https://yourdomain.com` in `.env` and in Vercel → Settings → Environment Variables (Production). Then redeploy. This updates the canonical URL, the link-preview tags, `robots.txt` and `sitemap.xml`.
6. `eljoshurdhi.vercel.app` already redirects (308, path kept) to `https://www.eljoshurdhi.com` through `vercel.json`. If the domain changes, update that redirect too.
7. Add the domain in [Google Search Console](https://search.google.com/search-console) and submit `https://yourdomain.com/sitemap.xml`.
8. Update the link everywhere else: Google Business Profile, Instagram bio, LinkedIn, Meta ads, email signature.

## Scripts

```bash
npm run dev       # local dev server (renders client-side)
npm run build     # build + prerender into dist/
npm run preview   # serve dist/ locally
npm run lint
```
