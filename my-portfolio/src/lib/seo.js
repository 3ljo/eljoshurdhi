// ---------------------------------------------------------------------------
// Everything search engines and AI crawlers read about the site: each page's
// title and description, its JSON-LD, and llms.txt. Built from the same
// config the pages render, so the structured data always matches what people
// see. Only real facts: no address, ratings or reviews until they exist.
//
// Used at build time by scripts/prerender.mjs, with SITE_URL passed in.
// ---------------------------------------------------------------------------
import { allLandingPages, landingBySlug, landingPages } from './landingPages'
import { about, brand, calendarUrl, clientTypes, faqs, packages, primaryCta, services, socials } from './siteConfig'

export const homeMeta = {
  path: '/',
  title: 'Eljo Shurdhi · Digital Marketing Studio for Growing Businesses',
  // Under 155 characters, so Google shows it whole.
  description:
    'Websites, online stores, SEO, social media, video, paid ads, AI tools and branding for any business, anywhere. Book a free 15-min call.',
  ogTitle: 'More customers, sales and bookings for your business',
  ogDescription: 'Websites, social media, ads, video and AI tools for any business, local or online. Book a free 15-min call.',
}

// Every indexable page: '/' plus one per landing page.
export const pages = [
  { id: 'home', ...homeMeta },
  ...allLandingPages.map(p => ({
    id: p.slug,
    path: `/${p.slug}`,
    title: p.title,
    description: p.description,
    ogTitle: p.h1,
    ogDescription: p.description,
  })),
]

const WORLDWIDE = { '@type': 'Place', name: 'Worldwide' }

const amount = price => Number(price.replace(/[^0-9.]/g, ''))

const qa = list =>
  list.map(item => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  }))

// The business, its founder and the website: the same three nodes on every
// page, so each page's own nodes can point to them by @id.
function shared(site) {
  const business = `${site}/#business`
  const person = `${site}/#eljo`
  const lowest = Math.min(...packages.map(p => amount(p.price)))
  return [
    {
      '@type': 'ProfessionalService',
      '@id': business,
      name: brand.name,
      description:
        'Digital marketing studio for any business, local or online: websites, online stores, SEO, social media, video, paid ads, AI tools and branding.',
      url: `${site}/`,
      logo: `${site}/icon-512.png`,
      image: `${site}/og-image.jpg`,
      email: brand.email,
      founder: { '@id': person },
      areaServed: WORLDWIDE,
      priceRange: `From $${lowest.toLocaleString('en-US')}`,
      knowsAbout: services.map(item => item.title),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Services',
        itemListElement: [
          ...services.map(item => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.title,
              description: item.benefit,
              provider: { '@id': business },
              areaServed: WORLDWIDE,
            },
          })),
          {
            '@type': 'OfferCatalog',
            name: 'Website packages',
            itemListElement: packages.map(p => ({
          '@type': 'Offer',
          name: p.name,
          description: p.forWho,
          url: `${site}/#packages`,
          price: amount(p.price),
          priceCurrency: 'USD',
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: amount(p.price),
            priceCurrency: 'USD',
          },
          itemOffered: {
            '@type': 'Service',
            name: `${p.name} package`,
            description: p.includes.join('. ') + '.',
            provider: { '@id': business },
          },
        })),
          },
        ],
      },
      ...(socials.instagram ? { sameAs: [socials.instagram] } : {}),
    },
    {
      '@type': 'Person',
      '@id': person,
      name: brand.name,
      jobTitle: 'Founder',
      description: 'Runs a small digital marketing studio that helps any business, local or online, get more customers, sales and bookings.',
      url: `${site}/#about`,
      image: `${site}/media/img/portrait-1080.webp`,
      worksFor: { '@id': business },
      sameAs: [socials.linkedin].filter(Boolean),
    },
    {
      '@type': 'WebSite',
      '@id': `${site}/#website`,
      url: `${site}/`,
      name: brand.name,
      inLanguage: 'en-US',
      publisher: { '@id': business },
    },
  ]
}

export function jsonLd(pageId, site) {
  const graph = shared(site)
  const landing = landingBySlug[pageId]
  if (!landing) {
    graph.push({ '@type': 'FAQPage', '@id': `${site}/#faq`, url: `${site}/`, mainEntity: qa(faqs) })
  } else {
    const url = `${site}/${landing.slug}`
    const pkg = packages.find(p => p.slug === landing.package)
    graph.push(
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: landing.title,
        description: landing.description,
        isPartOf: { '@id': `${site}/#website` },
        about: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: landing.service,
        serviceType: landing.service,
        description: landing.intro[1],
        url,
        provider: { '@id': `${site}/#business` },
        areaServed: WORLDWIDE,
        ...(pkg
          ? {
              offers: {
                '@type': 'Offer',
                name: `${pkg.name} package`,
                url,
                price: amount(pkg.price),
                priceCurrency: 'USD',
                priceSpecification: { '@type': 'PriceSpecification', minPrice: amount(pkg.price), priceCurrency: 'USD' },
              },
            }
          : {}),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${site}/` },
          { '@type': 'ListItem', position: 2, name: landing.short, item: url },
        ],
      },
      { '@type': 'FAQPage', '@id': `${url}#faq`, url, mainEntity: qa(landing.faqs) },
    )
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

// /llms.txt: a plain summary for AI assistants (llmstxt.org format).
export function llmsTxt(site) {
  const lines = [
    `# ${brand.name}`,
    '',
    `> ${brand.name} is a one-person digital marketing studio that works with any business, local or online, anywhere: local businesses, e-commerce brands, startups, personal brands and B2B companies. The goal of every project is more customers, sales and bookings.`,
    '',
    ...about.paragraphs.flatMap((p, i) => (i ? ["", p] : [p])),
    '',
    '## Services',
    '',
    ...services.map(item => `- **${item.title}**: ${item.benefit}${item.href ? ` More: ${site}${item.href}` : ''}`),
    '',
    'Social media, ads, video and AI tools are quoted per project. Ask for a custom quote.',
    '',
    '## Website packages (starting prices, USD; the final price is fixed in writing before work starts)',
    '',
    ...packages.flatMap(p => [`### ${p.name}: from ${p.price}`, '', p.forWho, '', ...p.includes.map(i => `- ${i}`), '']),
    '## Businesses I help',
    '',
    ...clientTypes.map(t => `- **${t.title}**: ${t.description}`),
    '- Any other business: get in touch.',
    '',
    '### Example pages for local trades',
    '',
    ...landingPages.map(p => `- [${p.short}](${site}/${p.slug}): ${p.description}`),
    '',
    '## How to get started',
    '',
    `- ${primaryCta}: ${calendarUrl || `${site}/#contact`}`,
    `- Email: ${brand.email}`,
    `- WhatsApp: ${brand.whatsappLabel}`,
    ...(socials.instagram ? [`- Instagram: ${socials.instagram}`] : []),
    ...(socials.linkedin ? [`- LinkedIn: ${socials.linkedin}`] : []),
    '',
    '## Frequently asked questions',
    '',
    ...faqs.flatMap(f => [`- **${f.question}** ${f.answer}`]),
    '',
    '## Notes',
    '',
    '- Work examples on the site marked "Concept" are built on licensed templates to show what a site could look like. None of them is a client project.',
    '- The studio does not publish client results or testimonials it cannot show.',
    '',
  ]
  return lines.join('\n')
}
