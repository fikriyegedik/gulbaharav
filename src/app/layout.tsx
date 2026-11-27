import type { Metadata } from 'next';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import MobileContactBar from '@/components/MobileContactBar';
import { generateLegalServiceSchema } from '@/lib/seo';

const cormorant = Cormorant_Garamond({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gulbaharav.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Av. Gülbahar Gedikoğlu Arslantaş | Hukuk & Arabuluculuk',
    template: '%s',
  },
  description:
    'Av. Arb. Gülbahar Gedikoğlu Arslantaş — İstanbul Kağıthane’de avukatlık, arabuluculuk, uzlaştırma ve bilirkişilik hizmetleri. Miras, aile ve gayrimenkul hukuku.',
  keywords: [
    'Gülbahar Gedikoğlu Arslantaş',
    'avukat',
    'arabuluculuk',
    'uzlaştırma',
    'bilirkişilik',
    'miras hukuku',
    'vakıflar hukuku',
    'Kağıthane avukat',
    'İstanbul avukat',
  ],
  authors: [{ name: 'Av. Gülbahar Gedikoğlu Arslantaş' }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Av. Gülbahar Gedikoğlu Arslantaş | Hukuk & Arabuluculuk',
    description:
      'Avukatlık, arabuluculuk, uzlaştırma ve bilirkişilik hizmetleri. Miras, aile ve gayrimenkul hukukunda profesyonel danışmanlık.',
    url: SITE_URL,
    type: 'website',
    locale: 'tr_TR',
    siteName: 'Av. Gülbahar Gedikoğlu Arslantaş',
    images: [
      {
        url: '/images/hero-office.jpg',
        width: 1200,
        height: 630,
        alt: 'Av. Gülbahar Gedikoğlu Arslantaş Hukuk & Arabuluculuk',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Av. Gülbahar Gedikoğlu Arslantaş | Hukuk & Arabuluculuk',
    description:
      'Avukatlık, arabuluculuk, uzlaştırma ve bilirkişilik hizmetleri.',
    images: ['/images/hero-office.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const legalServiceSchema = generateLegalServiceSchema();

  return (
    <html lang="tr" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceSchema) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <MobileContactBar />
      </body>
    </html>
  );
}
