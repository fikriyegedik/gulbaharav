import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticlesCatalog from '@/components/ArticlesCatalog';
import CTASection from '@/components/CTASection';
import { getArticles, getCategories } from '@/lib/wordpress';
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Çalışmalarımız | Hukuki Makaleler ve Yayınlar',
  description:
    'Hukuki makaleler, güncel mevzuat gelişmeleri ve Yargıtay kararları. Avukatlık, arabuluculuk ve uzlaştırma alanlarında bilgilendirici içerikler.',
  path: '/calismalarimiz',
});

export default async function CalismalarimizPage() {
  const [{ articles }, categories] = await Promise.all([
    getArticles(1, 50),
    getCategories(),
  ]);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Çalışmalarımız', url: '/calismalarimiz' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page Header */}
      <section className="bg-forest-dark pt-32 pb-16">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Çalışmalarımız' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <p className="text-gold tracking-[0.25em] uppercase text-xs mb-3">
            Yayınlar &amp; Makaleler
          </p>
          <h1 className="font-serif text-h1 text-ivory mb-4">Çalışmalarımız</h1>
          <p className="text-ivory/75 text-body-lg max-w-2xl leading-relaxed">
            Hukuki konularda bilgilendirici makaleler, güncel mevzuat değişiklikleri
            ve uygulamaya dönük hukuki değerlendirmeler.
          </p>
        </div>
      </section>

      <ArticlesCatalog articles={articles} categories={categories} />

      <CTASection />
    </>
  );
}
