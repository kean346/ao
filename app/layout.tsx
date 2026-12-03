import type { Metadata } from 'next';
import './globals.css';
import { siteConfig } from '@/lib/config';

const homepageUrl = new URL(siteConfig.url);
const shareTitle = `${siteConfig.name} | Commercial Supply & Procurement`;
const shareImage = {
  url: '/media/ao-share.jpg',
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} wordmark and folded star on a smoked-brass background`,
};

export const metadata: Metadata = {
  metadataBase: homepageUrl,
  title: {
    default: shareTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    siteName: siteConfig.name,
    url: homepageUrl,
    title: shareTitle,
    description: siteConfig.description,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description: siteConfig.description,
    images: [shareImage],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-ZA">
      <body className="antialiased">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <div className="site-frame">{children}</div>
      </body>
    </html>
  );
}
