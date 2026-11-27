export interface PracticeArea {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  image: string;
  relatedArticles?: string[];
}

export interface ServiceCard {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  kvkkConsent: boolean;
}

export interface SiteMetadata {
  title: string;
  description: string;
  url: string;
  ogImage?: string;
  keywords?: string[];
}
