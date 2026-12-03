export const siteConfig = {
  url: 'https://ao-jade.vercel.app/',
  name: 'AO Supply & Print',
  legalName: 'AO Enterprises (Pty) Ltd',
  email: 'info@aoenterprises.co.za',
  location: 'Pretoria, Gauteng, South Africa',
  phones: [
    { label: 'Head office', display: '076 217 4270', international: '+27762174270' },
    { label: 'Sales', display: '068 222 3611', international: '+27682223611' },
    { label: 'Sales', display: '072 588 5294', international: '+27725885294' },
  ],
  tagline: 'Commercial supply & procurement',
  description:
    'Reliable bulk stationery, commercial printing and long-term supply solutions for South African organisations.',
  navigation: [
    { label: 'Services', href: '/#services' },
    { label: 'Buying process', href: '/#procurement' },
    { label: 'About AO Supply & Print', href: '/#about' },
    { label: 'Contact', href: '/#contact' },
  ],
};

export const services = [
  {
    number: '01',
    slug: 'bulk-stationery-supply',
    title: 'Bulk Stationery Supply',
    summary: 'Stock up on stationery for offices, schools and institutions.',
    image: '/media/drift-stationery.webp',
    imageAlt: 'Paper reams, notebooks and envelopes on a sunlit worktable',
    capabilities: ['Office supplies', 'School stationery', 'Paper & filing'],
  },
  {
    number: '02',
    slug: 'commercial-paper-printing',
    title: 'Commercial & Paper Printing',
    summary: 'Specify your format, paper and finish. We’ll handle the print run.',
    image: '/media/drift-printing.webp',
    imageAlt: 'An ochre print proof passing through the rollers of an offset press',
    capabilities: ['Corporate print', 'Branded stationery', 'Bulk paper'],
  },
  {
    number: '03',
    slug: 'long-term-supply-contracts',
    title: 'Long-Term Supply Contracts',
    summary: 'Keep public and private sector orders on schedule, from tender to delivery.',
    image: '/media/drift-fulfilment.webp',
    imageAlt: 'Cartons and wrapped paper reams packed on a dispatch pallet',
    capabilities: ['Tender fulfilment', 'Repeat orders', 'Scheduled delivery'],
  },
];

export type Service = (typeof services)[number];

export const directors = [
  {
    name: 'Alwyn van der Merwe',
    role: 'Chief Executive Officer',
    portrait: '/media/directors/alwyn-van-der-merwe.jpeg',
    email: 'alwyn@aoenterprises.co.za',
    phone: '076 217 4270',
    phoneHref: '+27762174270',
  },
  {
    name: 'Sibusiso Junior Oratilwe Mkhatshwa',
    role: 'Chief Operating Officer',
    portrait: '/media/directors/oratilwe-mkhatshwa.jpeg',
    email: 'ora@aoenterprises.co.za',
    phone: '068 222 3611',
    phoneHref: '+27682223611',
  },
  {
    name: 'Kerrigan Adams',
    role: 'Chief Financial Officer',
    portrait: '/media/directors/kerrigan-adams.jpeg',
    email: 'kerrigan@aoenterprises.co.za',
    phone: '072 588 5294',
    phoneHref: '+27725885294',
  },
];

export type Director = (typeof directors)[number];
