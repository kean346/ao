import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { siteConfig } from '@/lib/config';
import { OrderSection } from '@/components/sections/order-section';
import { DriftServices } from '@/components/sections/drift-services';
import { Hero } from '@/components/sections/hero';
import { CompanySections } from '@/components/sections/company-sections';
import './homepage.css';

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  weight: '100 900',
  display: 'swap',
  adjustFontFallback: false,
  variable: '--homepage-inter',
});

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
};

const organisation = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${siteConfig.url}#organisation`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  email: siteConfig.email,
  url: siteConfig.url,
  logo: new URL('/media/ao-logo.webp', siteConfig.url).href,
  description: siteConfig.description,
  contactPoint: siteConfig.phones.map(({ label, international }) => ({
    '@type': 'ContactPoint',
    contactType: label,
    telephone: international,
  })),
};

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className={`drift-landing ${inter.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <DriftServices />
      <CompanySections />
      <OrderSection />
    </main>
  );
}
