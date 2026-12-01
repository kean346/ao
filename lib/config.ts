export const siteConfig = {
  url: 'https://ao-jade.vercel.app/',
  name: 'AO Enterprises',
  legalName: 'AO Enterprises (Pty) Ltd',
  location: 'Pretoria, Gauteng, South Africa',
  tagline: 'Commercial supply & procurement',
  description:
    'Reliable bulk stationery, commercial printing and long-term supply solutions for South African organisations.',
  navigation: [
    { label: 'Services', href: '/#services' },
    { label: 'Buying process', href: '/#procurement' },
    { label: 'About AO Enterprise', href: '/#about' },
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
  },
  {
    name: 'Sibusiso Junior Oratilwe Mkhatshwa',
    role: 'Chief Operating Officer',
    portrait: '/media/directors/oratilwe-mkhatshwa.jpeg',
  },
  {
    name: 'Kerrigan Adams',
    role: 'Chief Financial Officer',
    portrait: '/media/directors/kerrigan-adams.jpeg',
  },
];
