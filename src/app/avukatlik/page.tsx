import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Scale } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTASection from '@/components/CTASection';
import { practiceAreasData } from '@/data/practiceAreas';
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Avukatlık Hizmetleri',
  description:
    'Aile hukuku, miras hukuku ve gayrimenkul hukuku başta olmak üzere kapsamlı hukuki değerlendirme ve stratejik yaklaşım gerektiren nitelikli dosyalarda profesyonel avukatlık.',
  path: '/avukatlik',
});

export default function AvukatlikPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Avukatlık', url: '/avukatlik' },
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
          <Breadcrumbs items={[{ label: 'Avukatlık' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <p className="text-gold tracking-[0.25em] uppercase text-xs mb-3">
            Çalışma Alanlarımız
          </p>
          <h1 className="font-serif text-h1 text-ivory mb-4">Avukatlık Hizmetleri</h1>
          <p className="text-ivory/75 text-body-lg max-w-2xl leading-relaxed">
            Aile hukuku, miras hukuku ve gayrimenkul hukuku başta olmak üzere hukukun
            farklı disiplinlerinde stratejik ve bütüncül hukuki temsil.
          </p>
        </div>
      </section>

      {/* Practice Overview */}
      <section className="py-16 md:py-20 bg-white border-b border-charcoal/5">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-serif text-h2 text-forest-dark">
                Hukuki Yaklaşımımız
              </h2>
              <div className="gold-separator-left" />
              <p className="text-charcoal/75 text-body-lg leading-relaxed">
                Özellikle <strong>aile hukuku</strong>, <strong>miras hukuku</strong> ve{' '}
                <strong>gayrimenkul hukuku</strong> alanlarında yoğunlaşan çalışmalarını ekibi
                ve iş ortaklarıyla birlikte yürütmektedir. Hukuki niteliği, kapsamı ve çözüm
                süreçleri itibarıyla özellik arz eden, derinlikli değerlendirme ve stratejik
                yaklaşım gerektiren nitelikli dosyalarda kapsamlı hukuki temsil
                sağlanmaktadır.
              </p>
              <p className="text-charcoal/70 text-body leading-relaxed">
                Hukukun farklı disiplinlerinde edindiği deneyimi bütüncül bir perspektifle
                birleştiren Gedikoğlu Arslantaş, her uyuşmazlığın kendine özgü dinamiklerini
                gözeterek süreçleri titizlikle takip etmekte ve müvekkillerine özel,
                uygulanabilir hukuki çözümler geliştirmektedir.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-forest-dark text-ivory p-7 md:p-8 border border-gold/30">
                <Scale className="w-6 h-6 text-gold mb-4" />
                <h3 className="font-serif text-2xl text-ivory mb-3">
                  Danışmanlık ve Miras Hukuku Alanında Özel Araştırmalarınız İçin Randevu Alınız
                </h3>
                <p className="text-ivory/70 text-sm leading-relaxed mb-6">
                  Miras hukuku, vakıflar hukuku, tereke temsilciliği ve kayyımlık kapsamındaki
                  özel araştırmalarınız için randevu oluşturabilirsiniz.
                </p>
                <Link href="/iletisim" className="btn-primary w-full text-center">
                  Randevu Al
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas Grid */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          <div className="text-center mb-12">
            <div className="gold-separator mb-6" />
            <h2 className="font-serif text-h2 text-forest-dark mb-3">
              Hizmet Verdiğimiz Başlıca Alanlar
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceAreasData.map((area) => (
              <Link
                key={area.slug}
                href={`/avukatlik/${area.slug}`}
                className="group flex flex-col bg-white border border-charcoal/10 p-6 md:p-8 transition-all duration-500 hover:shadow-lg hover:border-gold/40 hover:-translate-y-1"
              >
                <div className="w-10 h-px bg-gold mb-4 transition-all duration-500 group-hover:w-16" />
                <h3 className="font-serif text-xl text-forest-dark mb-3 group-hover:text-gold-dark transition-colors duration-300">
                  {area.title}
                </h3>
                <p className="text-charcoal/65 text-sm leading-relaxed flex-1 mb-5">
                  {area.shortDescription}
                </p>
                <span className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold-dark group-hover:gap-2.5 gap-1.5 transition-all">
                  Detayları İncele
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-12 p-6 bg-white border border-gold/25">
            <p className="text-charcoal/70 text-sm leading-relaxed text-center">
              <strong className="text-forest-dark">Bilgilendirme:</strong> Yukarıda listelenen
              hizmet alanları genel bilgi amaçlıdır. Somut hukuki durumunuz için lütfen iletişime
              geçiniz.
            </p>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
