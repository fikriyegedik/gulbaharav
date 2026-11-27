import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, RefreshCw, User, BookOpen, Scale } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleCard from '@/components/ArticleCard';
import ArticleTableOfContents from '@/components/ArticleTableOfContents';
import ReadingProgress from '@/components/ReadingProgress';
import ShareButton from '@/components/ShareButton';
import CTASection from '@/components/CTASection';
import { getArticleBySlug, getArticles } from '@/lib/wordpress';
import { generateSEO, generateArticleSchema, generateBreadcrumbSchema } from '@/lib/seo';
import { formatDate } from '@/lib/utils';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const { articles } = await getArticles(1, 50);
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = await getArticleBySlug(params.slug);
  if (!article) {
    return generateSEO({ title: 'Makale Bulunamadı', noIndex: true });
  }

  return generateSEO({
    title: article.title,
    description: article.excerpt,
    path: `/calismalarimiz/${article.slug}`,
    ogImage: article.featuredImage || '/images/legal-library.jpg',
    article: {
      publishedTime: article.date,
      modifiedTime: article.modified,
      author: article.author,
      section: article.category,
    },
  });
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const [article, { articles: allArticles }] = await Promise.all([
    getArticleBySlug(params.slug),
    getArticles(1, 12),
  ]);

  if (!article) {
    notFound();
  }

  // Prioritize same-category articles for related section
  const sameCategory = allArticles.filter(
    (a) => a.slug !== article.slug && a.categorySlug === article.categorySlug
  );
  const otherArticles = allArticles.filter(
    (a) => a.slug !== article.slug && a.categorySlug !== article.categorySlug
  );
  const relatedArticles = [...sameCategory, ...otherArticles].slice(0, 3);

  const coverSrc = article.featuredImage || '/images/legal-library.jpg';
  const headings = article.headings || [];

  const articleSchema = generateArticleSchema({
    title: article.title,
    description: article.excerpt,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://gulbaharav.com'}/calismalarimiz/${article.slug}`,
    datePublished: article.date,
    dateModified: article.modified,
    author: article.author,
    image: coverSrc,
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Çalışmalarımız', url: '/calismalarimiz' },
    { name: article.title, url: `/calismalarimiz/${article.slug}` },
  ]);

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleSchema, breadcrumbSchema]),
        }}
      />

      {/* Editorial Article Header */}
      <section className="bg-forest-dark pt-32 pb-16">
        <div className="container-custom max-w-5xl">
          <Breadcrumbs
            items={[
              { label: 'Çalışmalarımız', href: '/calismalarimiz' },
              { label: article.title },
            ]}
          />

          <div className="mt-6">
            <span className="inline-block bg-gold text-forest-dark text-xs font-semibold tracking-wider uppercase px-3 py-1 mb-6">
              {article.category}
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl md:text-h1 text-ivory mb-6 text-balance">
              {article.title}
            </h1>

            <p className="text-ivory/75 text-body-lg max-w-3xl leading-relaxed mb-8">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-ivory/65 text-xs md:text-sm pt-6 border-t border-ivory/10">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-gold" />
                {article.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gold" />
                Yayın: {formatDate(article.date)}
              </span>
              <span className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-gold" />
                Güncelleme: {formatDate(article.modified)}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold" />
                {article.readingTime} dk okuma
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Body + Sticky Sidebar */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-6xl">
          {/* Featured Editorial Cover */}
          <div className="relative h-64 sm:h-80 md:h-[420px] mb-12 md:mb-16 overflow-hidden border border-charcoal/10 bg-forest-dark">
            <Image
              src={coverSrc}
              alt={article.featuredImageAlt || article.title}
              fill
              priority
              sizes="(max-width: 1200px) 100vw, 1100px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/40 via-transparent to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
            {/* Article Reading Column */}
            <article className="lg:col-span-8">
              {/* Mobile Collapsible TOC */}
              <ArticleTableOfContents headings={headings} variant="mobile" />

              {/* Editorial Prose Content */}
              <div
                className="prose prose-lg max-w-none
                  prose-headings:font-serif prose-headings:text-forest-dark prose-headings:font-semibold
                  prose-h2:text-2xl md:prose-h2:text-h3 prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-gold/25
                  prose-h3:text-xl prose-h3:mt-7 prose-h3:mb-3
                  prose-p:text-charcoal/80 prose-p:leading-[1.85] prose-p:mb-5
                  prose-a:text-gold-dark prose-a:font-medium prose-a:no-underline hover:prose-a:underline
                  prose-blockquote:border-l-2 prose-blockquote:border-gold prose-blockquote:bg-ivory/70 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:not-italic prose-blockquote:text-charcoal/80
                  prose-strong:text-forest-dark prose-strong:font-semibold
                  prose-ul:my-5 prose-li:text-charcoal/80 prose-li:leading-relaxed prose-li:marker:text-gold-dark"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* Legal Disclaimer */}
              <div className="mt-12 p-6 bg-ivory border-l-2 border-gold">
                <p className="text-charcoal/70 text-sm leading-relaxed">
                  <strong className="text-forest-dark">Yasal Bilgilendirme:</strong> Bu makale
                  genel bilgilendirme amacıyla hazırlanmış olup, somut olayınıza özgü hukuki
                  danışmanlık niteliği taşımamaktadır. Mevzuat hükümleri yayın/güncelleme tarihi
                  itibarıyla esas alınmıştır; hak kaybı yaşamamak için profesyonel hukuki destek
                  almanız önerilir.
                </p>
              </div>

              {/* Author Box + Share */}
              <div className="mt-10 p-6 md:p-8 bg-ivory/60 border border-charcoal/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-forest-dark text-gold flex items-center justify-center font-serif text-2xl flex-shrink-0">
                    G
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-gold-dark mb-1">
                      Yazar
                    </p>
                    <h3 className="font-serif text-xl text-forest-dark">{article.author}</h3>
                    <p className="text-xs text-charcoal/60">
                      Avukat &middot; Arabulucu &middot; Uzlaştırmacı
                    </p>
                  </div>
                </div>
                <ShareButton />
              </div>

              {/* Back Link */}
              <div className="mt-10 pt-6 border-t border-charcoal/10">
                <Link
                  href="/calismalarimiz"
                  className="inline-flex items-center text-gold-dark hover:text-forest-dark transition-colors text-sm font-medium"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Tüm Çalışmalara Dön
                </Link>
              </div>
            </article>

            {/* Sticky Desktop Sidebar */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="lg:sticky lg:top-28 space-y-6">
                <ArticleTableOfContents headings={headings} variant="desktop" />

                {article.legislation && article.legislation.length > 0 && (
                  <div className="bg-ivory/70 border border-charcoal/10 p-6">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-charcoal/10">
                      <BookOpen className="w-4 h-4 text-gold-dark" />
                      <h2 className="font-serif text-lg text-forest-dark">İlgili Mevzuat</h2>
                    </div>
                    <ul className="space-y-2.5">
                      {article.legislation.map((law) => (
                        <li
                          key={law}
                          className="text-xs md:text-sm text-charcoal/75 leading-relaxed pl-3 border-l-2 border-gold/60"
                        >
                          {law}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-forest-dark text-ivory p-7 border border-gold/25">
                  <Scale className="w-6 h-6 text-gold mb-4" />
                  <h3 className="font-serif text-xl text-ivory mb-3">
                    Hukuki Destek Alın
                  </h3>
                  <p className="text-ivory/70 text-sm leading-relaxed mb-6">
                    Bu konuyla ilgili somut hukuki durumunuzu değerlendirmek için randevu
                    oluşturabilirsiniz.
                  </p>
                  <Link href="/iletisim" className="btn-primary w-full text-center">
                    İletişime Geçin
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="section-padding bg-ivory border-t border-charcoal/5">
          <div className="container-custom">
            <div className="text-center mb-12">
              <div className="gold-separator mb-6" />
              <h2 className="font-serif text-h3 text-forest-dark">İlgili Çalışmalar</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.id} article={related} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
