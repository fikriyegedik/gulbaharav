import { Metadata } from 'next';
import Link from 'next/link';
import { Award, CheckCircle2, FileSearch, Scale } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTASection from '@/components/CTASection';
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Bilirkişilik',
  description:
    'Av. Gülbahar Gedikoğlu Arslantaş — İş Hukuku, Aile Hukuku, Miras Hukuku ve Borçlar Hukuku alanlarında objektif, tarafsız ve gerekçeli bilirkişilik faaliyetleri.',
  path: '/bilirkisilik',
});

const expertiseAreas = [
  {
    title: 'İş Hukuku',
    description: 'İşçilik alacakları, fesih ve çalışma ilişkilerine yönelik teknik inceleme ve hesaplamalar.',
  },
  {
    title: 'Aile Hukuku',
    description: 'Mal rejimlerinin tasfiyesi ve aile hukukundan doğan mali uyuşmazlıklarda teknik değerlendirmeler.',
  },
  {
    title: 'Miras Hukuku',
    description: 'Tereke tespiti, tenkis, denkleştirme ve miras paylaşımına ilişkin kapsamlı teknik incelemeler.',
  },
  {
    title: 'Borçlar Hukuku',
    description: 'Sözleşme ilişkileri, tazminat ve borçlar hukuku uyuşmazlıklarında gerekçeli teknik raporlama.',
  },
];

const principles = [
  {
    icon: Scale,
    title: 'Objektif ve Tarafsız İnceleme',
    description:
      'Tevdi edilen uyuşmazlıkların teknik ve özel bilgi gerektiren yönleri tarafsızlık ilkesiyle ele alınır.',
  },
  {
    icon: FileSearch,
    title: 'Titiz Dosya Değerlendirmesi',
    description:
      'Dosya kapsamındaki tüm bilgi, belge ve veriler sistematik biçimde incelenerek değerlendirilir.',
  },
  {
    icon: Award,
    title: 'Gerekçeli ve Denetlenebilir Rapor',
    description:
      'Ulaşılan tespit ve sonuçlar bilimsel esaslara uygun, anlaşılır ve denetlenebilir biçimde ortaya konulur.',
  },
];

export default function BilirkisilikPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Bilirkişilik', url: '/bilirkisilik' },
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
          <Breadcrumbs items={[{ label: 'Bilirkişilik' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <p className="text-gold tracking-[0.25em] uppercase text-xs mb-3">
            Teknik İnceleme &amp; Değerlendirme
          </p>
          <h1 className="font-serif text-h1 text-ivory mb-4">Bilirkişilik</h1>
          <p className="text-ivory/75 text-body-lg max-w-2xl leading-relaxed">
            İlgili mevzuat ve mesleki etik ilkeler çerçevesinde objektif, tarafsız ve
            bilimsel esaslara uygun bilirkişilik faaliyetleri.
          </p>
        </div>
      </section>

      {/* Main Description */}
      <section className="section-padding bg-white">
        <div className="article-container">
          <h2 className="font-serif text-h2 text-forest-dark mb-4">
            Bilirkişilik Yaklaşımımız
          </h2>
          <div className="gold-separator-left mb-6" />
          <div className="space-y-5 text-charcoal/75 text-body-lg leading-relaxed">
            <p>
              Farklı hukuk disiplinlerindeki bilgi birikimini ve uygulama deneyimini
              bilirkişilik alanına da aktaran <strong>Gülbahar Gedikoğlu Arslantaş</strong>,
              bu görevini ilgili mevzuat hükümleri ve mesleki etik ilkeler ışığında
              titizlikle yürütmektedir.
            </p>
            <p>
              Kendisine tevdi edilen dosyalarda, uyuşmazlığın teknik ve özel uzmanlık
              gerektiren yönlerini objektif, tarafsız ve bilimsel esaslara dayalı bir
              metodoloji ile incelemeyi temel ilke edinmektedir.
            </p>
            <p>
              Değerlendirme sürecinde dosya kapsamındaki tüm bilgi ve belgeleri ayrıntılı
              biçimde ele alarak, ulaşılan tespit ve kanaatlerin gerekçeli, açık ve
              denetlenebilir bir rapor düzeni içinde sunulmasına azami özen göstermektedir.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          <div className="text-center mb-14">
            <div className="gold-separator mb-6" />
            <h2 className="font-serif text-h2 text-forest-dark mb-3">
              Bilirkişilik Uzmanlık Alanları
            </h2>
            <p className="text-charcoal/65 max-w-xl mx-auto text-sm md:text-base">
              Maltepe Üniversitesi bünyesinde tamamlanan bilirkişilik uzmanlık eğitimleri
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {expertiseAreas.map((area) => (
              <div
                key={area.title}
                className="bg-white border border-charcoal/10 p-6 md:p-7 hover:border-gold/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-gold-dark flex-shrink-0" />
                  <h3 className="font-serif text-xl text-forest-dark">{area.title}</h3>
                </div>
                <p className="text-charcoal/65 text-sm leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>

          {/* Principles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {principles.map((item) => (
              <div key={item.title} className="bg-white/80 border border-charcoal/10 p-7">
                <item.icon className="w-7 h-7 text-gold-dark mb-4" />
                <h3 className="font-serif text-lg text-forest-dark mb-2">{item.title}</h3>
                <p className="text-charcoal/65 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/ben-kimim#egitimler-ve-uzmanliklar" className="btn-dark">
              Tüm Eğitim ve Uzmanlıkları İncele
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
