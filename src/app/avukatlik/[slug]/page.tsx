import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, CheckCircle2, Scale } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import ArticleCard from '@/components/ArticleCard';
import CTASection from '@/components/CTASection';
import { practiceAreasData, getPracticeAreaBySlug } from '@/data/practiceAreas';
import { getArticles } from '@/lib/wordpress';
import { generateSEO, generateBreadcrumbSchema, generateLegalServiceSchema } from '@/lib/seo';

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  return practiceAreasData.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const area = getPracticeAreaBySlug(params.slug);
  if (!area) {
    return generateSEO({ title: 'Hizmet Alanı Bulunamadı', noIndex: true });
  }

  return generateSEO({
    title: `${area.title} | Avukatlık Hizmetleri`,
    description: area.shortDescription,
    path: `/avukatlik/${area.slug}`,
    ogImage: area.image,
  });
}

export default async function PracticeAreaDetailPage({ params }: PageProps) {
  const area = getPracticeAreaBySlug(params.slug);
  if (!area) {
    notFound();
  }

  const { articles } = await getArticles(1, 12);
  const relatedArticles = articles.filter((a) =>
    area.relatedArticleSlugs.includes(a.slug)
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Avukatlık', url: '/avukatlik' },
    { name: area.title, url: `/avukatlik/${area.slug}` },
  ]);

  const serviceSchema = generateLegalServiceSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([breadcrumbSchema, serviceSchema]) }}
      />

      {/* Header */}
      <section className="bg-forest-dark pt-32 pb-16 relative overflow-hidden">
        <div className="container-custom relative z-10">
          <Breadcrumbs
            items={[
              { label: 'Avukatlık', href: '/avukatlik' },
              { label: area.title },
            ]}
          />
          <div className="gold-separator-left mb-6 mt-4" />
          <p className="text-gold tracking-[0.25em] uppercase text-xs mb-3">
            Çalışma Alanı
          </p>
          <h1 className="font-serif text-h1 text-ivory mb-4">{area.title}</h1>
          <p className="text-ivory/75 text-body-lg max-w-2xl leading-relaxed">
            {area.shortDescription}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Content */}
            <div className="lg:col-span-8 space-y-12">
              {/* Cover Image */}
              <div className="relative h-64 sm:h-80 md:h-96 bg-forest-dark overflow-hidden border border-charcoal/10">
                <Image
                  src={area.image}
                  alt={area.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/40 to-transparent" />
              </div>

              {/* Overview */}
              <div>
                <h2 className="font-serif text-h2 text-forest-dark mb-4">
                  Genel Çerçeve
                </h2>
                <div className="gold-separator-left mb-6" />
                <p className="text-charcoal/75 text-body-lg leading-relaxed">
                  {area.overview}
                </p>
              </div>

              {/* Scope */}
              <div>
                <h2 className="font-serif text-h3 text-forest-dark mb-4">
                  Hizmet Kapsamımız
                </h2>
                <div className="gold-separator-left mb-6" />
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {area.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-4 bg-ivory/60 border border-charcoal/5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-gold-dark mt-1 flex-shrink-0" />
                      <span className="text-sm text-charcoal/80 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* FAQs */}
              {area.faqs.length > 0 && (
                <div>
                  <h2 className="font-serif text-h3 text-forest-dark mb-4">
                    Sık Sorulan Sorular
                  </h2>
                  <div className="gold-separator-left mb-6" />
                  <div className="space-y-5">
                    {area.faqs.map((faq) => (
                      <div key={faq.question} className="border-b border-charcoal/10 pb-5">
                        <h3 className="font-serif text-lg text-forest-dark mb-2">
                          {faq.question}
                        </h3>
                        <p className="text-charcoal/70 text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Back link */}
              <div className="pt-4">
                <Link
                  href="/avukatlik"
                  className="inline-flex items-center text-sm font-medium text-gold-dark hover:text-forest-dark transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Tüm Avukatlık Hizmetlerine Dön
                </Link>
              </div>
            </div>

            {/* Right Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="lg:sticky lg:top-28 space-y-6">
                {/* Legislation Box */}
                <div className="bg-ivory/80 border border-charcoal/10 p-6">
                  <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-charcoal/10">
                    <BookOpen className="w-4 h-4 text-gold-dark" />
                    <h3 className="font-serif text-lg text-forest-dark">İlgili Mevzuat</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {area.legislation.map((law) => (
                      <li
                        key={law}
                        className="text-xs md:text-sm text-charcoal/75 leading-relaxed pl-3 border-l-2 border-gold/60"
                      >
                        {law}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quick Contact Box */}
                <div className="bg-forest-dark text-ivory p-7 border border-gold/25">
                  <Scale className="w-6 h-6 text-gold mb-4" />
                  <h3 className="font-serif text-xl text-ivory mb-3">
                    Hukuki Değerlendirme
                  </h3>
                  <p className="text-ivory/70 text-sm leading-relaxed mb-6">
                    {area.title} kapsamındaki hukuki süreçleriniz için ön görüşme ve randevu
                    oluşturabilirsiniz.
                  </p>
                  <Link href="/iletisim" className="btn-primary w-full text-center">
                    Randevu Talep Et
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="section-padding bg-ivory">
          <div className="container-custom">
            <div className="text-center mb-12">
              <div className="gold-separator mb-6" />
              <h2 className="font-serif text-h3 text-forest-dark">
                İlgili Hukuki Makaleler
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection />
    </>
  );
}
