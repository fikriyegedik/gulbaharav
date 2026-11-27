import type { Article, WPArticle, ArticleCategory } from '@/types/article';
import {
  sampleArticles,
  sampleCategories,
  extractHeadingsAndInjectIds,
} from '@/data/articles';

const API_URL = process.env.WORDPRESS_API_URL || '';

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

function calculateReadingTime(content: string): number {
  const text = stripHtml(content);
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function mapWPArticle(post: WPArticle): Article {
  const media = post._embedded?.['wp:featuredmedia']?.[0];
  const terms = post._embedded?.['wp:term']?.[0];
  const author = post._embedded?.author?.[0];
  const { html, headings } = extractHeadingsAndInjectIds(post.content.rendered);

  const acfLegislation = Array.isArray(post.acf?.legislation)
    ? (post.acf?.legislation as string[])
    : undefined;

  return {
    id: post.id,
    slug: post.slug,
    title: stripHtml(post.title.rendered),
    excerpt: stripHtml(post.excerpt.rendered),
    content: html,
    date: post.date,
    modified: post.modified,
    featuredImage: media?.source_url || '/images/legal-library.jpg',
    featuredImageAlt: media?.alt_text || stripHtml(post.title.rendered),
    category: terms?.[0]?.name || 'Genel',
    categorySlug: terms?.[0]?.slug || 'genel',
    readingTime: calculateReadingTime(post.content.rendered),
    author: author?.name || 'Av. Gülbahar Gedikoğlu Arslantaş',
    legislation: acfLegislation,
    headings,
  };
}

export async function getArticles(
  page = 1,
  perPage = 12,
  category?: number,
  search?: string
): Promise<{ articles: Article[]; totalPages: number; total: number }> {
  if (!API_URL || API_URL.includes('your-wordpress-site.com')) {
    const start = (page - 1) * perPage;
    const sliced = sampleArticles.slice(start, start + perPage);
    return {
      articles: sliced,
      totalPages: Math.ceil(sampleArticles.length / perPage),
      total: sampleArticles.length,
    };
  }

  const params = new URLSearchParams({
    _embed: 'true',
    page: String(page),
    per_page: String(perPage),
    orderby: 'date',
    order: 'desc',
  });

  if (category) params.append('categories', String(category));
  if (search) params.append('search', search);

  try {
    const res = await fetch(`${API_URL}/posts?${params}`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error('WordPress API error');

    const posts: WPArticle[] = await res.json();
    const totalPages = Number(res.headers.get('X-WP-TotalPages')) || 1;
    const total = Number(res.headers.get('X-WP-Total')) || posts.length;

    return {
      articles: posts.map(mapWPArticle),
      totalPages,
      total,
    };
  } catch {
    return {
      articles: sampleArticles.slice(0, perPage),
      totalPages: 1,
      total: sampleArticles.length,
    };
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!API_URL || API_URL.includes('your-wordpress-site.com')) {
    return sampleArticles.find((a) => a.slug === slug) || null;
  }

  try {
    const res = await fetch(`${API_URL}/posts?slug=${encodeURIComponent(slug)}&_embed=true`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) throw new Error('WordPress API error');

    const posts: WPArticle[] = await res.json();
    if (posts.length === 0) {
      return sampleArticles.find((a) => a.slug === slug) || null;
    }

    return mapWPArticle(posts[0]);
  } catch {
    return sampleArticles.find((a) => a.slug === slug) || null;
  }
}

export async function getCategories(): Promise<ArticleCategory[]> {
  if (!API_URL || API_URL.includes('your-wordpress-site.com')) {
    return sampleCategories;
  }

  try {
    const res = await fetch(`${API_URL}/categories?per_page=100&hide_empty=true`, {
      next: { revalidate: 300 },
    });

    if (!res.ok) throw new Error('WordPress API error');

    return await res.json();
  } catch {
    return sampleCategories;
  }
}
