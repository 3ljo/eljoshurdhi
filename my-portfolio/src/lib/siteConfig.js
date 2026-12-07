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
  { label: 'Services', href: '/#services' },
  { label: 'Work', href: '/#work' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Packages', href: '/#packages' },
  { label: 'FAQ', href: '/#faq' },
]

export const hero = {
  // One line per array item; the headline is set line by line. Keep each
  // line to about 16 characters so it fits a phone screen.
  headline: ['Your next', 'customers are', 'online right now.', 'We make sure', 'they choose you.'],
  subline: 'Websites, social media, ads, video and AI tools that bring any business more customers, sales and bookings.',
}

// What I do: one card per service, each with a one-line benefit. `href`
// links a card to a page that goes deeper on it. `image` is either a photo
// from src/lib/media.js (`picture`) or a single file (`src`), always our own
// work: site screenshots, stills from our video ads and studio photos.
export const services = [
  { slug: 'websites', title: 'Websites and landing pages', benefit: 'Pages that turn visitors into calls, bookings and sales.', image: { src: '/media/shots/eshb-desktop-720.webp', alt: 'The ESHB launch site on a desktop screen', pos: '50% 0%' } },
  { slug: 'stores', title: 'Online stores', benefit: 'A shop that takes people from browsing to checkout without friction.', image: { picture: 'shopper', alt: 'A shopper walking out with bags' } },
  {
    slug: 'seo',
    image: { src: '/media/reels/found.jpg', alt: 'A search bar typing a search, from the Found video ad', pos: '50% 70%' },
    title: 'SEO and Google Business Profile',
    benefit: 'Show up when people search for what you sell, on Google and on the map.',
    href: '/google-business-profile-setup',
    linkLabel: 'Google Business Profile setup',
  },
  {
    slug: 'social',
    image: { src: '/media/reels/next-level.jpg', alt: 'Level up: content that stops the scroll, from the Next Level video ad', pos: '50% 45%' },
    title: 'Social media and content',
    benefit: 'Instagram, TikTok and LinkedIn that look sharp and stay active, without you doing the posting.',
  },
  { slug: 'video', title: 'Video ads and short-form video', benefit: 'Short videos made to stop the scroll and tell people why you.', image: { src: '/media/reels/the-road-real.jpg', alt: 'A man checking his phone, from The Road video ad', pos: '50% 68%' } },
  { slug: 'ads', title: 'Paid ads', benefit: 'Meta, Google and TikTok ads aimed at the people most likely to buy.', image: { picture: 'denaro', alt: 'A hand reaching into a wallet' } },
  {
    slug: 'ai',
    image: { picture: 'receptionist', alt: 'A payphone on a graffiti wall, off the hook' },
    title: 'AI tools for businesses',
    benefit: 'AI receptionists, chatbots and automations that answer, follow up and book for you, day and night.',
  },
  { slug: 'branding', title: 'Branding and design', benefit: 'A look people remember and trust, from your logo to your posts.', image: { picture: 'posters', alt: 'Bold graphic shapes painted on a city wall' } },
]

// Businesses I help. The trade pages (src/lib/landingPages.js) are listed
// under this as examples.
export const clientTypes = [
  { title: 'Local businesses', image: { name: 'stock-client-local', alt: 'An OPEN sign hanging in a shop door' }, description: 'Shops, salons, trades and restaurants that need people nearby to find them and book.' },
  { title: 'E-commerce brands', image: { name: 'stock-client-ecom', alt: 'Someone packing an order into a cardboard box' }, description: 'Online stores that need more visitors, and more of them reaching checkout.' },
  { title: 'Startups', image: { name: 'stock-client-startup', alt: 'A man working on a laptop by a window' }, description: 'New products that need a launch site, a clear story and their first customers.' },
  { title: 'Personal brands', image: { name: 'stock-client-personal', alt: 'A creator holding a video camera' }, description: 'Coaches, creators and experts who want to look as good online as they are at their work.' },
  { title: 'B2B companies', image: { name: 'stock-client-b2b', alt: 'A team meeting around a table' }, description: 'Service and software companies that need a site and content that win the meeting.' },
]

// Work. `kind: 'concept'` = built on a licensed template to show what's
// possible, never a client site. Say so on the card. `kind: 'live'` = a real
// project that is live. Do NOT add clients, results or numbers here unless
// they are real and you can show them.
export const work = [
  {
    slug: 'aquila',
    kind: 'live',
    title: 'Aquila Closets',
    business: 'Custom closets and storage',
    does: 'A premium site with big photos of the work and a free design consultation up front.',
    href: 'https://aquila-nine-lemon.vercel.app/',
    shot: 'aquila',
    note: 'Designed and built by me.',
  },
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
    slug: 'barbershop',
    kind: 'concept',
    title: 'Barbershop site',
    business: 'Barbershop',
    does: 'Your cuts, prices and hours, with one clear button to book a chair.',
    href: 'https://html.dynamiclayers.net/dl/barbershop/index.html?storefront=envato-elements',
    shot: 'tpl-barbershop',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'beauty',
    kind: 'concept',
    title: 'Beauty salon site',
    business: 'Hair, nail or beauty salon',
    does: 'Treatments, prices and opening hours, with booking one tap away.',
    href: 'https://beautyou-html.axiomthemes.com/?storefront=envato-elements',
    shot: 'tpl-beautyou',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'cleaning',
    kind: 'concept',
    title: 'Cleaning company site',
    business: 'Home or office cleaning',
    does: 'Lists each cleaning service and turns visitors into quote requests.',
    href: 'https://html.kodesolution.com/2025/cleanify-html/?storefront=envato-elements',
    shot: 'tpl-cleanify',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'roofing',
    kind: 'concept',
    title: 'Roofing company site',
    business: 'Roofer',
    does: 'Repairs and replacements up front, and a button to book an inspection.',
    href: 'https://html.designingmedia.com/roofora/?storefront=envato-elements',
    shot: 'tpl-roofora',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'painting',
    kind: 'concept',
    title: 'Painting company site',
    business: 'Painter or decorator',
    does: 'Bold photos of finished jobs and a clear way to ask for a quote.',
    href: 'https://up2client.com/envato/home-rakshak/painting/html/home_image.html?storefront=envato-elements',
    shot: 'tpl-painting',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'foodify',
    kind: 'concept',
    title: 'Restaurant site',
    business: 'Restaurant or fast food',
    does: 'Menu, opening hours and online ordering, right on the first screen.',
    href: 'https://previewwws.xyz/html/foodify/?storefront=envato-elements',
    shot: 'tpl-foodify',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'bruin',
    kind: 'concept',
    title: 'Café and coffee shop site',
    business: 'Café or coffee shop',
    does: 'A warm, photo-led site with the menu and a button to book a table.',
    href: 'https://htmldemo.zcubethemes.com/bruin/?storefront=envato-elements',
    shot: 'tpl-bruin',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'execoore',
    kind: 'concept',
    title: 'Tech company site',
    business: 'Software or IT company',
    does: 'Explains what you sell in one line, with quote and free-trial buttons up front.',
    href: 'https://templates.themekit.dev/execoore/?storefront=envato-elements',
    shot: 'tpl-execoore',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'lawyers',
    kind: 'concept',
    title: 'Law firm site',
    business: 'Lawyer or professional firm',
    does: 'Practice areas, the team and case studies, with an easy way to get in touch.',
    href: 'https://matchthemes.com/demohtml/lawyers/?storefront=envato-elements',
    shot: 'tpl-lawyers',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'agivee',
    kind: 'concept',
    title: 'Corporate business site',
    business: 'Company or consultancy',
    does: 'A clean company site with products, pricing and a clear way to get started.',
    href: 'https://www.indonez.com/html-demo/agivee/?storefront=envato-elements',
    shot: 'tpl-agivee',
    note: 'Built on a licensed template.',
  },
  {
    slug: 'zubuz',
    kind: 'concept',
    title: 'Startup and app site',
    business: 'Startup, SaaS or fintech',
    does: 'A bold launch page that sells the app and drives free-trial sign-ups.',
    href: 'https://zubuz.netlify.app/?storefront=envato-elements',
    shot: 'tpl-zubuz',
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
// public/media/reels as <slug>.mp4 with a <slug>.jpg still. They advertise this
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
    description: 'Tell us about your business and what you want more of: customers, sales or bookings.',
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
    image: { name: 'stock-pkg-starter', alt: 'An open laptop on a desk' },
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
    image: { name: 'stock-pkg-growth', alt: 'A laptop showing a growth chart, next to a coffee' },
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
    image: { name: 'stock-pkg-full', alt: 'Fireworks lighting up the night sky' },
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

// CONFIRM: payment terms and call hours are yours to decide. Edit to match
// how you actually work.
export const faqs = [
  {
    question: 'Do you only work with local businesses?',
    answer: 'No. I work with any business, local or online, anywhere.',
  },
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

export const businessTypes = ['Local business', 'Online store', 'Startup', 'Personal brand', 'B2B company', 'Other']

export const packageOptions = [
  ...packages.map(p => ({ value: p.slug, label: `${p.name} website · from ${p.price}` })),
  { value: 'custom', label: 'Custom quote: social, ads, video or AI' },
  { value: 'not-sure', label: 'Not sure yet' },
]

// The bio. The About section was taken off the page; this text is still used
// in llms.txt (src/lib/seo.js), the plain summary for AI search tools.
export const about = {
  title: 'Hi, I’m Eljo',
  paragraphs: [
    'I run this digital marketing studio. I build websites and online stores, run social media and ads, make videos and set up AI tools, for any kind of business, anywhere.',
    'I’ve built online stores, booking tools, launch sites and an AI receptionist. Everything I make has one job: bringing you more customers, sales and bookings.',
    'When you work with us, you talk to me. I’ll tell you honestly what your business needs, and what it doesn’t.',
  ],
}
