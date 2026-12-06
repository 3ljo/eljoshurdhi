// ---------------------------------------------------------------------------
// Single source of truth for everything commercial on the site: brand info,
// contact settings, packages, work, process, FAQ. Edit copy here; components
// only lay it out.
//
// Voice: friendly, direct, short sentences. Talk about the visitor's calls,
// bookings and customers. No jargon, and no claim we can't back up.
//
// Anything marked PLACEHOLDER or CONFIRM must be filled in or checked by Eljo
// before it is treated as final.
// ---------------------------------------------------------------------------

export const brand = {
  name: 'Eljo Shurdhi',
  // Shown on the site and used by the email fallback of the contact form.
  email: 'shurdhieljo@outlook.com',
  whatsapp: 'https://wa.me/355682080411',
  whatsappLabel: '+355 68 208 0411',
}

// PLACEHOLDER: paste your Cal.com or Calendly link for the free 15-min call,
// e.g. 'https://cal.com/your-name/15min'. While this is empty, every
// "Book a free 15-min call" button scrolls to the contact form instead, so no
// button ever leads nowhere.
export const calendarUrl = ''

// The contact form sends through Web3Forms (free). Get an access key at
// https://web3forms.com (it is tied to the inbox that receives the leads; it
// is safe to expose in the page). Set it as VITE_WEB3FORMS_KEY in .env or in
// Vercel → Settings → Environment Variables. Until it is set, the form opens
// the visitor's email app with everything filled in.
export const web3formsKey = import.meta.env.VITE_WEB3FORMS_KEY ?? ''

// PLACEHOLDER social links. Leave a link empty ('') and it is simply not
// shown anywhere on the site.
export const socials = {
  instagram: '', // PLACEHOLDER: e.g. 'https://www.instagram.com/your-handle/'
  linkedin: 'https://www.linkedin.com/in/eljo-shurdhi-6580111bb/', // PLACEHOLDER: swap for a company page if you make one
}

export const primaryCta = 'Book a free 15-min call'

export const navLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Packages', href: '/#packages' },
  { label: 'About', href: '/#about' },
  { label: 'FAQ', href: '/#faq' },
]

export const hero = {
  // One line per array item; the headline is set line by line. Keep each
  // line to about 16 characters so it fits a phone screen.
  headline: ['Your next', 'customers are', 'searching Google', 'right now.', 'We make sure', 'they find you.'],
  subline: 'Websites, Google and Instagram for local businesses.',
}

// Work. `kind: 'concept'` = built on a licensed template to show what's
// possible, never a client site. Say so on the card. `kind: 'live'` = a real
// project that is live. Do NOT add clients, results or numbers here unless
// they are real and you can show them.
export const work = [
  {
    slug: 'clinic',
    kind: 'concept',
    title: 'Clinic booking site',
    business: 'Clinic or private practice',
    does: 'Shows services and opening hours, and lets patients book an appointment online.',
    href: 'https://demoxml.com/html/doctor/?storefront=envato-elements',
    shot: 'tpl-doctor',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'contractor',
    kind: 'concept',
    title: 'Contractor quote site',
    business: 'Roofer, builder or painter',
    does: 'Shows past jobs and the services you offer, and collects quote requests.',
    href: 'https://demoxml.com/html/construct/?storefront=envato-elements',
    shot: 'tpl-construct',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'hotel',
    kind: 'concept',
    title: 'Hotel & restaurant site',
    business: 'Hotel, B&B or restaurant',
    does: 'Big photos, rooms and menu up front, and a clear way to book a table or a stay.',
    href: 'https://st.ourhtmldemo.com/new/Grandeur/?storefront=envato-elements',
    shot: 'tpl-grandeur',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'sage',
    kind: 'live',
    title: 'Online shop',
    business: 'Shop or small brand',
    does: 'Takes shoppers from browsing to checkout: products, cart and payment.',
    href: 'https://ecomerce-sage-eight.vercel.app/',
    shot: 'sage',
    note: 'Designed and built from scratch. A demo store, not a client shop.',
  },
  {
    slug: 'receptionist',
    kind: 'live',
    title: 'AI receptionist',
    business: 'Salon, clinic or any business that takes calls',
    does: 'Answers the phone day and night, answers questions and books the appointment.',
    href: 'https://ai-recepsionist-codo.vercel.app/',
    shot: 'aireceptionist',
    note: 'Designed and built from scratch. The app sits behind a sign-in.',
  },
  {
    slug: 'eshb',
    kind: 'live',
    title: 'ESHB',
    business: 'Launch site for a new agency',
    does: 'A bold one-page site with a clear path to get in touch.',
    href: 'https://eshb.vercel.app/',
    shot: 'eshb',
    note: 'Designed and built from scratch.',
  },
]

// Video ads Eljo made (30 s, 9:16, voice and music). Files live in
// public/media/ads as <slug>.mp4 with a <slug>.jpg still. They advertise this
// studio; they are not client ads, and the Work section says so.
export const videoAds = [
  { slug: 'next-level', title: 'Next Level', about: 'Real footage, game-style levels: found, trusted, booked.' },
  { slug: 'the-road-real', title: 'The Road', about: 'Real footage: the road a customer takes, from Google to booked.' },
  { slug: 'the-road', title: 'The Road (motion)', about: 'The same story, fully animated.' },
  { slug: 'lights-on', title: 'Lights On', about: 'A 3D night street where every shop is lit except yours.' },
  { slug: 'found', title: 'Found', about: 'Short and direct: if they can’t find you, they book someone else.' },
]

// PLACEHOLDER: real testimonials only. Add one object per client, with their
// permission. The section stays hidden while this list is empty.
// Example shape:
// { quote: 'What they said, in their words.', name: 'First Last', business: 'Business name, City, State' }
export const testimonials = []

export const processSteps = [
  {
    title: 'Book a free 15-min call',
    description: 'Tell us about your business and what you want more of: calls, bookings or walk-ins.',
  },
  {
    title: 'Get a fixed price in writing',
    description: 'You get the plan, the price and the launch date before any work starts.',
  },
  {
    title: 'We build it, you approve it',
    description: 'You see everything before it goes live. Then we launch and connect it to Google and Instagram.',
  },
]

// CONFIRM: the "includes" lists are a draft scope. Make sure you're happy to
// deliver every line at these starting prices.
export const packages = [
  {
    slug: 'starter',
    name: 'Starter',
    forWho: 'Get online and start taking calls and bookings.',
    price: '$649',
    recommended: false,
    includes: [
      'A one-page website built around your services',
      'Tap-to-call and a booking or contact form',
      'Fast and easy to use on phones',
      'Connected to your own web address',
      'Google Business Profile set up or cleaned up',
    ],
  },
  {
    slug: 'growth',
    name: 'Growth',
    forWho: 'Show up on Google when people nearby search for what you do.',
    price: '$1,797',
    recommended: true,
    includes: [
      'Up to 5 pages: services, prices, gallery, about, contact',
      'A page for each main service, written so Google understands what you do and where',
      'Google Business Profile filled in with photos, hours and services',
      'Instagram bio and link set up to send people to your booking page',
      'An easy way to ask happy customers for Google reviews',
    ],
  },
  {
    slug: 'full-launch',
    name: 'Full Launch',
    forWho: 'Website, Google and Instagram, all set up for you.',
    price: '$4,497',
    recommended: false,
    includes: [
      'Everything in Growth',
      'Online booking or quote requests built in',
      'Instagram profile refresh and a starter set of post designs',
      'Tracking set up, so you can see your calls and form messages',
    ],
  },
]

export const promise = {
  title: 'Fixed price, in writing',
  body: 'Before any work starts, you get the price, what’s included and the launch date in writing. If you want to add something later, you see the new price first and say yes or no. No surprise bills.',
  points: [
    { title: 'One price, agreed up front', description: 'The number we agree on is the number you pay.' },
    { title: 'You talk to the person doing the work', description: 'No account managers. You deal with me directly.' },
  ],
}

// CONFIRM: check every sentence of the bio is true and how you'd say it.
export const about = {
  title: 'Hi, I’m Eljo',
  paragraphs: [
    'I run this small studio. I build websites and set up Google and Instagram for local businesses in the US.',
    'I’ve built online stores, booking tools and launch sites. Now I focus on one thing: helping local businesses get more calls and bookings.',
    'When you work with us, you talk to me. I’ll tell you honestly what your business needs, and what it doesn’t.',
  ],
}

// CONFIRM: payment terms and call hours are yours to decide. Edit to match
// how you actually work.
export const faqs = [
  {
    question: 'How long does it take?',
    answer:
      'It depends on the package and how quickly we get your photos and details. You get a launch date in writing before we start.',
  },
  {
    question: 'How do I pay?',
    answer:
      'Half to start and half when your site goes live. You get a simple invoice, and you can pay by card or bank transfer.',
  },
  {
    question: 'Do we need to meet in person?',
    answer:
      'No. We talk on a video call at a time that suits you. Everything else happens by email or WhatsApp, so you never wait for a meeting.',
  },
  {
    question: 'What do you need from me?',
    answer:
      'Your logo if you have one, photos of your work, your services and prices, and access to your Google Business Profile and Instagram. Missing something? We’ll help you sort it out.',
  },
  {
    question: 'I already have a website. Can you help?',
    answer: 'Yes. On the call we’ll look at it together and tell you honestly whether to fix it or replace it.',
  },
]

export const businessTypes = ['Salon', 'Barber', 'Roofer', 'Painter', 'Cleaner', 'Restaurant', 'Other']

export const packageOptions = [
  ...packages.map(p => ({ value: p.slug, label: `${p.name} · from ${p.price}` })),
  { value: 'not-sure', label: 'Not sure yet' },
]
