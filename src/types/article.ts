// WordPress Article Types
export interface WPArticle {
  id: number;
  slug: string;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  date: string;
  modified: string;
  featured_media: number;
  categories: number[];
  tags: number[];
  acf?: Record<string, unknown>;
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string;
      alt_text: string;
    }>;
    'wp:term'?: Array<Array<{
      id: number;
      name: string;
      slug: string;
    }>>;
    author?: Array<{
      name: string;
      avatar_urls: Record<string, string>;
    }>;
  };
}

export interface ArticleHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface Article {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  modified: string;
  featuredImage: string | null;
  featuredImageAlt: string;
  category: string;
  categorySlug: string;
  readingTime: number;
  author: string;
  legislation?: string[];
  headings?: ArticleHeading[];
}

export interface ArticleCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
}
