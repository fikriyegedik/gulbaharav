import type { Metadata } from 'next';

const SITE_NAME = 'Av. Gülbahar | Hukuk & Arabuluculuk';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://gulbaharav.com';
const SITE_DESCRIPTION = 'Profesyonel avukatlık, arabuluculuk ve uzlaştırma hizmetleri. Güvenilir, etik ve şeffaf hukuki danışmanlık.';

interface SEOParams {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    section?: string;
  };
  noIndex?: boolean;
}

export function generateSEO({
  title,
  description,
  path = '',
  ogImage,
  article,
  noIndex = false,
}: SEOParams): Metadata {
  const pageTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const pageDescription = description || SITE_DESCRIPTION;
  const url = `${SITE_URL}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      siteName: SITE_NAME,
      locale: 'tr_TR',
      type: article ? 'article' : 'website',
      ...(ogImage && {
        images: [{ url: ogImage, width: 1200, height: 630, alt: title || SITE_NAME }],
      }),
      ...(article && {
        publishedTime: article.publishedTime,
        modifiedTime: article.modifiedTime,
        authors: article.author ? [article.author] : undefined,
        section: article.section,
      }),
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      ...(ogImage && { images: [ogImage] }),
    },
  };
}

export function generateArticleSchema(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  author: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    url: article.url,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(article.image && {
      image: {
        '@type': 'ImageObject',
        url: article.image,
      },
    }),
  };
}

export function generateLegalServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    address: {
      '@type': 'PostalAddress',
      addressLocality: '[[PLACEHOLDER: Şehir]]',
      addressCountry: 'TR',
    },
    telephone: '[[PLACEHOLDER: Telefon]]',
    email: '[[PLACEHOLDER: E-posta]]',
    priceRange: '$$',
  };
}

export function generateBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
