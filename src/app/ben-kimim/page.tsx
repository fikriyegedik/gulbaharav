import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Linkedin, GraduationCap, Briefcase, Scale, ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import QualificationsTabs from '@/components/QualificationsTabs';
import CTASection from '@/components/CTASection';
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo';

const LINKEDIN_URL =
  'https://www.linkedin.com/in/g%C3%BClbahar-gediko%C4%9Flu-arslanta%C5%9F-475a38437/';

export const metadata: Metadata = generateSEO({
  title: 'Ben Kimim? | Av. Gülbahar Gedikoğlu Arslantaş',
  description:
    '2016 Ankara Üniversitesi Hukuk Fakültesi mezunu Av. Arb. Gülbahar Gedikoğlu Arslantaş hakkında; mesleki geçmişi, miras ve vakıflar hukuku çalışmaları, eğitimleri ve uzmanlıkları.',
  path: '/ben-kimim',
});

export default function BenKimimPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Ben Kimim?', url: '/ben-kimim' },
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
          <Breadcrumbs items={[{ label: 'Ben Kimim?' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <p className="text-gold tracking-[0.25em] uppercase text-xs mb-3">
            Özgeçmiş &amp; Uzmanlıklar
          </p>
          <h1 className="font-serif text-h1 text-ivory mb-4">
            Gülbahar Gedikoğlu Arslantaş Kimdir?
          </h1>
          <p className="text-ivory/75 text-body-lg max-w-2xl">
            Avukatlık, arabuluculuk, uzlaştırmacılık ve bilirkişilik alanlarında bağımsız
            hukuk pratiği.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Portrait & Quick Info Column */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <div className="relative aspect-[3/4] bg-forest-dark border border-charcoal/10 mb-6 overflow-hidden shadow-md">
                  <Image
                    src="/images/office-portrait.jpg"
                    alt="Av. Gülbahar Gedikoğlu Arslantaş Hukuk Bürosu"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/35 via-transparent to-transparent" />
                </div>

                {/* Quick Info */}
                <div className="space-y-4 border-t border-charcoal/10 pt-6">
                  <div>
                    <p className="text-xs text-charcoal/45 uppercase tracking-wider mb-1">
                      Ad Soyad
                    </p>
                    <p className="text-forest-dark font-semibold">
                      Av. Gülbahar Gedikoğlu Arslantaş
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-charcoal/45 uppercase tracking-wider mb-1">
                      Görevler
                    </p>
                    <p className="text-charcoal/80 text-sm">
                      Avukat &middot; Arabulucu &middot; Uzlaştırmacı &middot; Bilirkişi
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-charcoal/45 uppercase tracking-wider mb-1">
                      Eğitim
                    </p>
                    <p className="text-charcoal/80 text-sm">
                      Ankara Üniversitesi Hukuk Fakültesi (2016)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-charcoal/45 uppercase tracking-wider mb-1">
                      Baro
                    </p>
                    <p className="text-charcoal/80 text-sm">İstanbul Barosu</p>
                  </div>
                  <div className="pt-2">
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-3 border border-gold/40 bg-ivory/60 text-forest-dark text-xs font-semibold uppercase tracking-wider hover:bg-gold hover:text-forest-dark transition-colors"
                    >
                      <Linkedin className="w-4 h-4 text-gold-dark" />
                      LinkedIn Profilini Görüntüle
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-2 space-y-14">
              {/* Biography */}
              <div>
                <h2 className="font-serif text-h3 text-forest-dark mb-4">
                  Mesleki Geçmiş
                </h2>
                <div className="gold-separator-left mb-6" />
                <div className="space-y-4 text-charcoal/75 text-body-lg leading-relaxed">
                  <p>
                    Gülbahar Gedikoğlu Arslantaş, 2016 yılında{' '}
                    <strong>Ankara Üniversitesi Hukuk Fakültesi</strong>’nden mezun olmuştur.
                    Mezuniyetinin ardından kendi hukuk bürosunu kurarak bağımsız bir hukuk
                    pratiği içerisinde meslek hayatına adım atmıştır.
                  </p>
                  <p>
                    Avukatlık faaliyetlerinin yanı sıra uzmanlık alanlarını ve mesleki
                    yetkinliklerini farklı disiplinlerle zenginleştirerek{' '}
                    <strong>arabuluculuk</strong>, <strong>uzlaştırmacılık</strong> ve{' '}
                    <strong>bilirkişilik</strong> görevlerini de üstlenmektedir.
                  </p>
                  <p>
                    Özellikle <strong>miras hukuku</strong> ve{' '}
                    <strong>vakıflar hukuku</strong> alanlarında yoğunlaşan Gedikoğlu Arslantaş,
                    kapsamlı hukuki inceleme ve stratejik yaklaşım gerektiren uyuşmazlıklar
                    üzerine çalışmaktadır. Miras hukuku pratiği kapsamında mahkemeler nezdinde{' '}
                    <strong>tereke temsilciliği</strong> ve <strong>kayyımlık</strong> görevleri
                    yürütmekte; iş ortakları ve alanında uzman meslektaşlarıyla birlikte hukuki
                    niteliği itibarıyla özellik arz eden, yüksek değerli ve nitelikli
                    dosyaların takibinde aktif rol almaktadır.
                  </p>
                  <p>
                    Çalışmalarında hukuki derinliği, titiz dosya takibini ve çözüm odaklı
                    stratejik bakışı esas alan Gedikoğlu Arslantaş, müvekkillerine güvenilir,
                    özenli ve şeffaf bir hukuki danışmanlık sunmayı hedeflemektedir.
                  </p>
                  <p className="text-charcoal/65 text-body">
                    Evli ve bir çocuk annesi olan Gülbahar Gedikoğlu Arslantaş, mesleki
                    faaliyetlerini kendi hukuk bürosunda sürdürmektedir.
                  </p>
                </div>
              </div>

              {/* Education & Career Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-ivory/60 border border-charcoal/10">
                  <div className="flex items-center gap-2.5 mb-3">
                    <GraduationCap className="w-5 h-5 text-gold-dark" />
                    <h3 className="font-serif text-xl text-forest-dark">Lisans Eğitimi</h3>
                  </div>
                  <p className="font-medium text-charcoal text-sm">
                    Ankara Üniversitesi Hukuk Fakültesi
                  </p>
                  <p className="text-xs text-charcoal/55 mt-1">Mezuniyet: 2016</p>
                </div>

                <div className="p-6 bg-ivory/60 border border-charcoal/10">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Briefcase className="w-5 h-5 text-gold-dark" />
                    <h3 className="font-serif text-xl text-forest-dark">Bağımsız Pratik</h3>
                  </div>
                  <p className="font-medium text-charcoal text-sm">
                    Gedikoğlu Arslantaş Hukuk Bürosu
                  </p>
                  <p className="text-xs text-charcoal/55 mt-1">
                    Kurucu Avukat, Arabulucu, Uzlaştırmacı &amp; Bilirkişi
                  </p>
                </div>
              </div>

              {/* Interactive Qualifications Tabs */}
              <QualificationsTabs />

              {/* Inheritance Law Research Callout */}
              <div className="bg-forest-dark text-ivory p-7 md:p-8 border border-gold/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-gold text-xs uppercase tracking-[0.2em] mb-2">
                    <Scale className="w-4 h-4" />
                    Özel Hukuki Danışmanlık
                  </div>
                  <h3 className="font-serif text-2xl text-ivory mb-2">
                    Danışmanlık ve Miras Hukuku Alanında Özel Araştırmalarınız İçin Randevu Alınız
                  </h3>
                  <p className="text-ivory/70 text-sm leading-relaxed">
                    Miras hukuku, vakıflar hukuku, tereke temsilciliği ve kayyımlık süreçleri
                    için ön görüşme talep edebilirsiniz.
                  </p>
                </div>
                <Link href="/iletisim" className="btn-primary flex-shrink-0 whitespace-nowrap">
                  Randevu Al
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
