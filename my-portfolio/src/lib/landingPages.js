// ---------------------------------------------------------------------------
// One landing page per trade, plus the Google Business Profile service page.
// Each is prerendered at /<slug> with its own title, description, H1,
// canonical, FAQ and structured data (scripts/prerender.mjs).
//
// Same voice as siteConfig: plain words, short sentences, outcomes the owner
// cares about. No invented clients, results, numbers or reviews. Each page's
// copy is written for that trade, not the same text with the word swapped.
//
// `package` is the slug of the package in siteConfig that fits best.
// ---------------------------------------------------------------------------

export const landingPages = [
  {
    slug: 'websites-for-salons',
    image: { name: 'stock-trade-salon', alt: 'A woman with bright red hair, freshly styled' },
    short: 'Salons',
    service: 'Website design for hair and beauty salons',
    title: 'Websites for Hair & Beauty Salons · Eljo Shurdhi',
    description:
      'A salon website that turns Google searches into booked appointments, with Google and Instagram set up for you. Book a free 15-min call.',
    h1: 'Websites for salons that fill your chair',
    intro: [
      'Most people choose a salon on their phone, in a couple of minutes. They search, look at photos, check prices and book wherever booking is easiest. If your work only lives on Instagram and booking happens in your DMs, many of them move on before you ever hear from them.',
      'I build salon websites that do one job: turn a look at your work into a booked appointment. Your services and prices are clear, your best photos come first, and the Book button is never more than a thumb away.',
    ],
    problemsTitle: 'Where salons lose bookings online',
    problems: [
      {
        title: 'Booking happens in your DMs',
        description:
          'Answering “are you free Saturday?” between clients eats your day. A booking link on your site and your Google profile lets people pick a time themselves.',
      },
      {
        title: 'Your prices are a mystery',
        description:
          'When people can’t see a starting price, many don’t ask. They book the salon that shows one. Clear “from” prices reassure the right clients.',
      },
      {
        title: 'Your best work is buried',
        description: 'Your color, cuts and nails sell themselves, if people see them. Your site and Google profile put your strongest photos first.',
      },
    ],
    includedTitle: 'What your salon website includes',
    included: [
      'A fast, phone-first site with your services, prices and photos',
      'A Book button on every screen, linked to the booking app you already use (booking built into the site is Full Launch)',
      'Separate pages for your main services (up to 5 on Growth; more on Full Launch), like color, cuts or nails, so Google understands what you offer',
      'Your Google Business Profile filled in with photos, hours and services',
      'Your Instagram bio linking straight to booking',
      'An easy way to ask happy clients for a Google review',
    ],
    package: 'growth',
    packageWhy:
      'Growth fits most salons: up to 5 pages for your main services, your booking app linked everywhere, and Google and Instagram set up to send people to it. Booking built into the site itself is Full Launch.',
    faqTitle: 'Salon website questions',
    faqs: [
      {
        question: 'Can you connect the booking app I already use?',
        answer:
          'Usually, yes. If your booking app gives you a booking link or a widget, I put it on your site and your Google profile. That’s part of Growth. If you don’t use one yet, booking built into your site comes with Full Launch, and we’ll talk through the options on the call.',
      },
      {
        question: 'I don’t have professional photos. Is that a problem?',
        answer: 'No. Good, well-lit phone photos of your work are enough to start. I’ll tell you which shots to take and pick the strongest ones.',
      },
      {
        question: 'Do I still need Instagram if I have a website?',
        answer:
          'They do different jobs. Instagram shows off your work; your website and Google profile are where people check prices and book. I set them up to point to each other.',
      },
    ],
  },
  {
    slug: 'websites-for-barbers',
    image: { name: 'stock-trade-barber', alt: 'A barber trimming a client’s beard' },
    short: 'Barbers',
    service: 'Website design for barbershops',
    title: 'Websites for Barbershops · Eljo Shurdhi',
    description:
      'A barbershop website that shows your cuts, prices and hours and gets people booked, with your Google profile set up. Book a free 15-min call.',
    h1: 'Websites for barbers that keep the chairs busy',
    intro: [
      'Someone needs a fresh cut before Friday. They search “barber near me”, glance at the photos, the prices and the hours, and pick a shop. That choice often takes less than a minute, and it usually goes to the shop that makes it easiest.',
      'I build simple, sharp websites for barbershops: your cuts, your prices, your hours, where you are, and one clear way to book or walk in. Then I make sure your Google listing says the same thing, so nobody turns up to a locked door.',
    ],
    problemsTitle: 'Where barbershops lose customers online',
    problems: [
      {
        title: 'Walk-in or appointment? Nobody knows',
        description:
          'Say it clearly. Whether you take walk-ins, bookings or both, your site and Google profile tell people what to expect before they come.',
      },
      {
        title: 'Your hours are wrong somewhere',
        description: 'Old hours on Google send people to a closed shop, and many don’t come back. I make your hours match everywhere.',
      },
      {
        title: 'Clients can’t find their barber',
        description:
          'Regulars want their barber. A section showing each barber, with photos of their cuts, helps regulars and new faces book the right chair.',
      },
    ],
    includedTitle: 'What your barbershop website includes',
    included: [
      'A one-page site with your cuts, prices, hours and map',
      'Tap-to-call and a Book button, linked to the booking app you already use (booking built into the site is Full Launch)',
      'Photos of your cuts up front, and a section showing each barber, with their own booking link if your app supports it',
      'Your Google Business Profile set up or cleaned up, with the right hours',
      'Connected to your own web address',
    ],
    package: 'starter',
    packageWhy:
      'Starter fits most shops: one strong page, tap-to-call, your booking app linked and a clean Google profile. With several barbers or services to show, Growth gives you more pages. Booking built into the site itself is Full Launch.',
    faqTitle: 'Barbershop website questions',
    faqs: [
      {
        question: 'I only take walk-ins. Do I need a website?',
        answer:
          'Walk-in customers decide on the spot, from their phone. Your site and Google profile tell them where you are, when you’re open and what a cut costs, which is exactly what they check.',
      },
      {
        question: 'Can each barber have their own booking link?',
        answer: 'If your booking app supports it, yes. Each barber gets a spot in the barbers section of your page, with their own booking link.',
      },
      {
        question: 'How do I keep my hours up to date?',
        answer: 'You change them in your Google Business Profile. I’ll show you how when I hand everything over. It takes a minute.',
      },
    ],
  },
  {
    slug: 'websites-for-roofers',
    image: { name: 'stock-trade-roofer', alt: 'The roof of a modern house' },
    short: 'Roofers',
    service: 'Website design for roofing companies',
    title: 'Websites for Roofing Companies · Eljo Shurdhi',
    description:
      'A roofing website that earns homeowners’ trust fast and collects quote requests, with your Google profile set up. Book a free 15-min call.',
    h1: 'Websites for roofers that bring in quote requests',
    intro: [
      'Nobody shops for a roof for fun. People search when there’s a leak, storm damage or a roof that’s past its time, and they’re nervous about who they let up on their house. Before they call, they want proof you’re real, local and careful.',
      'I build roofing websites that answer those worries fast: who you are, where you work, what you do, photos of real jobs and a short form to ask for a quote. Every page ends with a way to call you.',
    ],
    problemsTitle: 'Where roofers lose jobs online',
    problems: [
      {
        title: 'Homeowners don’t trust you yet',
        description:
          'Your license and insurance details, real job photos and your Google reviews belong where people can see them. Trust is what gets the call.',
      },
      {
        title: 'Leads come in after hours',
        description:
          'A leak doesn’t wait for office hours. A quote form collects the address, the problem and the best way to reach them, so you call back ready.',
      },
      {
        title: 'Google doesn’t know where you work',
        description: 'Pages for your main services and clearly listed service areas help Google show you to people in the towns you actually cover.',
      },
    ],
    includedTitle: 'What your roofing website includes',
    included: [
      'Separate pages for your main services (up to 5 on Growth; more on Full Launch): repairs, replacements, inspections, gutters or whatever you do',
      'A quote request form that asks the right questions',
      'Tap-to-call on every page',
      'A gallery of your jobs, with before-and-after photos if you have them',
      'Your service areas listed clearly',
      'Your Google Business Profile filled in with photos, services and areas',
    ],
    package: 'growth',
    packageWhy:
      'Growth fits most roofers: up to 5 pages for your main services, a gallery of jobs and a Google profile showing the areas you cover. Full Launch adds call tracking, so you can see every call and form message.',
    faqTitle: 'Roofing website questions',
    faqs: [
      {
        question: 'Can I list the towns I cover?',
        answer: 'Yes. Your site lists your service areas, and your Google Business Profile is set to the same areas, so people in those towns can find you.',
      },
      {
        question: 'I don’t have many job photos. What then?',
        answer:
          'Start taking them on every job, before and after. Until then we use what you have. I never use stock photos and pretend they’re your work.',
      },
      {
        question: 'What happens when a storm hits and everyone is searching?',
        answer:
          'That’s when being easy to find and easy to contact matters most. Your site and Google profile are ready for it, and the quote form takes requests even while you’re on a roof.',
      },
    ],
  },
  {
    slug: 'websites-for-painters',
    image: { name: 'stock-trade-painter', alt: 'A paint roller on a freshly painted wall' },
    short: 'Painters',
    service: 'Website design for painting contractors',
    title: 'Websites for Painting Contractors · Eljo Shurdhi',
    description:
      'A painting contractor website that shows your finished work and collects estimate requests, with Google set up. Book a free 15-min call.',
    h1: 'Websites for painters that turn photos into estimates',
    intro: [
      'Painting is a job people judge with their eyes. Before anyone asks for an estimate, they want to see rooms and houses you’ve already done, and get a feel for whether you’re tidy, on time and easy to deal with.',
      'I build painting websites around your finished work: clean galleries of interior and exterior jobs, the services you offer, the areas you cover and a simple form to ask for an estimate. Your photos do the selling. The site just gets out of the way.',
    ],
    problemsTitle: 'Where painters lose work online',
    problems: [
      {
        title: 'Your best jobs are stuck on your phone',
        description:
          'Great photos sitting in your camera roll don’t win work. A gallery on your site and your Google profile puts them in front of people who are deciding.',
      },
      {
        title: 'Estimate requests are vague',
        description:
          '“How much to paint my house?” is hard to answer. A short form asks for the rooms or surfaces and the rough size, so you can give a real number faster.',
      },
      {
        title: 'You look like every other painter',
        description: 'Show what you do differently: the prep, the paint you use, how you protect floors and furniture. Small details win trust.',
      },
    ],
    includedTitle: 'What your painting website includes',
    included: [
      'Galleries for interior, exterior and cabinet work, or whatever you do',
      'Separate pages for your main services (up to 5 on Growth; more on Full Launch)',
      'An estimate request form that asks the right questions',
      'Tap-to-call on every page',
      'Your Google Business Profile filled in with photos and services',
      'An easy way to ask happy customers for Google reviews',
    ],
    package: 'growth',
    packageWhy: 'Growth fits most painters: room for a proper gallery, up to 5 pages for your main services and a Google profile full of your photos.',
    faqTitle: 'Painting website questions',
    faqs: [
      {
        question: 'Should I show prices on my site?',
        answer:
          'Painting prices depend on the job, so most painters don’t list fixed prices. You can explain what affects the price and invite people to ask for an estimate. We’ll decide together on the call.',
      },
      {
        question: 'Do you write the text for the site?',
        answer: 'Yes. I write it from what you tell me on the call, in plain language, and you approve every word before it goes live.',
      },
      {
        question: 'I do commercial work too. Can the site show both?',
        answer: 'Yes. Homeowners and property managers want different things, so your commercial work gets its own section, with its own photos, on the same site.',
      },
    ],
  },
  {
    slug: 'websites-for-cleaning-companies',
    image: { name: 'stock-trade-cleaning', alt: 'A mop cleaning a floor' },
    short: 'Cleaning companies',
    service: 'Website design for cleaning companies',
    title: 'Websites for Cleaning Companies · Eljo Shurdhi',
    description:
      'A cleaning company website that shows what you clean, where and for how much, and wins new clients. Google set up too. Book a free 15-min call.',
    h1: 'Websites for cleaning companies that win regular clients',
    intro: [
      'Hiring a cleaner means letting a stranger into your home or office. People compare a few companies, and the one that feels most trustworthy and easiest to book usually gets the job, often for months or years.',
      'I build cleaning company websites that make that choice easy: what you clean, what each clean includes, the areas you cover, starting prices and a quick way to ask for a quote or book.',
    ],
    problemsTitle: 'Where cleaning companies lose clients online',
    problems: [
      {
        title: 'Nobody knows what’s included',
        description:
          '“Standard” and “deep” clean mean different things to everyone. A simple checklist for each service removes the guesswork, and the arguments later.',
      },
      {
        title: 'Trust is the whole sale',
        description:
          'Say whether you’re insured and how you choose your team, and show real reviews and real photos. People need to feel safe handing over a key.',
      },
      {
        title: 'Quote requests miss the details',
        description: 'Bedrooms, bathrooms, how often, any pets. A short form collects it all, so you can quote in one reply instead of five.',
      },
    ],
    includedTitle: 'What your cleaning website includes',
    included: [
      'Separate pages for your main services (up to 5 on Growth; more on Full Launch): regular, deep, move-in/move-out or office cleaning',
      'A clear checklist of what each clean includes',
      'A quote or booking form that asks the right questions',
      'Your service areas listed clearly',
      'Your Google Business Profile filled in with services, areas and photos',
      'An easy way to ask happy clients for Google reviews',
    ],
    package: 'growth',
    packageWhy: 'Growth fits most cleaning companies: up to 5 pages for your main services, clear areas and a Google profile set up for local searches.',
    faqTitle: 'Cleaning company website questions',
    faqs: [
      {
        question: 'Should I put prices on my site?',
        answer:
          'Starting prices help in cleaning, because people want a ballpark before they ask. We can show “from” prices and explain what changes them.',
      },
      {
        question: 'Can clients book recurring cleans online?',
        answer:
          'If you use a booking tool that handles recurring visits, I connect it. If not, a request form works well, and you confirm the schedule yourself.',
      },
      {
        question: 'I clean offices, not homes. Does this still fit?',
        answer: 'Yes. The site then speaks to office managers instead: reliability, after-hours work and one point of contact.',
      },
    ],
  },
  {
    slug: 'websites-for-restaurants',
    image: { name: 'stock-trade-restaurant', alt: 'A restaurant table set for dinner' },
    short: 'Restaurants',
    service: 'Website design for restaurants',
    title: 'Websites for Restaurants · Eljo Shurdhi',
    description:
      'A restaurant website with your menu, hours and photos that gets tables booked, with Google and Instagram set up. Book a free 15-min call.',
    h1: 'Websites for restaurants that get tables booked',
    intro: [
      'People decide where to eat on their phone, often in the car or on the sidewalk. They want three things fast: the menu, the hours and a way to book or order. If any of those is hard to find, they go next door.',
      'I build restaurant websites that put those three things first, with big photos of your food and your room. Then I make your Google profile and Instagram match, so every place someone finds you sends them to the same table.',
    ],
    problemsTitle: 'Where restaurants lose tables online',
    problems: [
      {
        title: 'Your menu is a blurry PDF',
        description: 'PDF menus are slow and hard to read on a phone. A real menu page loads fast, reads well and is easy to update.',
      },
      {
        title: 'Your hours differ across the internet',
        description: 'Holiday hours on Instagram, old hours on Google. I make them match, so nobody arrives to a dark dining room.',
      },
      {
        title: 'Booking and ordering are buried',
        description: 'If you take reservations or online orders, the button belongs at the top of every screen, not three taps deep.',
      },
    ],
    includedTitle: 'What your restaurant website includes',
    included: [
      'A fast, phone-first site with your menu, hours, location and photos',
      'Book a table and order buttons, linked to the services you already use',
      'A real, readable menu page instead of a PDF',
      'Your Google Business Profile with menu, photos, hours and booking link',
      'Your Instagram bio and link set up to send people to book or order',
      'Instagram profile refresh and a starter set of post designs',
    ],
    package: 'full-launch',
    packageWhy:
      'Full Launch fits most restaurants: your site, Google and Instagram work together, and you get post designs to keep your page fresh. A smaller spot can start with Growth.',
    faqTitle: 'Restaurant website questions',
    faqs: [
      {
        question: 'Can you link my reservation or delivery apps?',
        answer: 'Yes. If you use a reservation or ordering service, I link it from your site, your Google profile and your Instagram.',
      },
      {
        question: 'How do I update the menu when dishes change?',
        answer: 'On the call we agree how menu updates work: you edit it yourself, or you send changes to me.',
      },
      {
        question: 'We already have great food photos. Can you use them?',
        answer: 'Yes, as long as they’re yours to use. If not, I’ll tell you which shots to take.',
      },
    ],
  },
]

// The service page for Google Business Profile setup. Same shape as a trade
// page, so it renders with the same layout.
export const gbpPage = {
  slug: 'google-business-profile-setup',
  image: { name: 'stock-trade-gbp', alt: 'A hand holding a phone showing a map' },
  short: 'Google Business Profile setup',
  service: 'Google Business Profile setup',
  title: 'Google Business Profile Setup · Eljo Shurdhi',
  description:
    'Get your Google Business Profile set up or fixed: hours, categories, services and photos, so nearby customers find and call you. Free 15-min call.',
  h1: 'Google Business Profile setup for local businesses',
  intro: [
    'When someone searches for what you do near them, Google shows a map with a few businesses on it. That map is built from Google Business Profiles. For many local businesses it’s the first place customers see them, before they ever open a website.',
    'I set up your profile from scratch, or clean up the one you have, so it’s complete, accurate and makes it easy for people to call, book or visit.',
  ],
  problemsTitle: 'What usually needs fixing',
  problems: [
    {
      title: 'Wrong or missing hours',
      description: 'The fastest way to lose a customer is sending them to a closed door. Your regular and holiday hours should always be right.',
    },
    {
      title: 'The wrong category',
      description: 'Your main category tells Google what you are. The wrong one can keep you out of the searches that matter most.',
    },
    {
      title: 'No photos, or old ones',
      description: 'A profile with real, recent photos looks alive. An empty one looks closed.',
    },
    {
      title: 'No easy next step',
      description: 'Your phone number, website and booking link should be one tap away from the map.',
    },
  ],
  includedTitle: 'What the setup includes, by package',
  included: [
    'Every package: a new profile created, or your existing one claimed and cleaned up',
    'Every package: help with Google’s verification step',
    'Every package: the right main and extra categories',
    'Every package: hours, holiday hours and your address or service areas',
    'Every package: links to your website and booking page',
    'Growth and up: your services and a clear description in plain language',
    'Growth and up: your best photos uploaded',
    'Growth and up: an easy way to ask happy customers for Google reviews',
  ],
  package: 'starter',
  packageWhy:
    'Every package includes Google Business Profile setup. Starter sets up or cleans up your profile, next to a one-page website. Growth fills it in completely, with photos, hours and services, and adds an easy way to ask for reviews.',
  faqTitle: 'Google Business Profile questions',
  faqs: [
    {
      question: 'Do I need a website as well?',
      answer: 'A profile alone helps, but people often tap through to your website before they call or book. That’s why every package includes both.',
    },
    {
      question: 'How long does verification take?',
      answer: 'That’s up to Google, and it varies. I guide you through it and tell you exactly what Google asks for.',
    },
    {
      question: 'I have a profile but can’t log in. Can you help?',
      answer: 'Usually, yes. Google has a way to request access to an existing profile, and we’ll go through it together.',
    },
    {
      question: 'Can you guarantee I’ll be first on Google Maps?',
      answer:
        'No, and be careful with anyone who does. Nobody controls Google’s rankings. What I can do is make sure your profile is complete, accurate and set up the way Google recommends.',
    },
  ],
}

export const allLandingPages = [...landingPages, gbpPage]
export const landingBySlug = Object.fromEntries(allLandingPages.map(p => [p.slug, p]))
