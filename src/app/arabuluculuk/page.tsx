import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTASection from '@/components/CTASection';
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Arabuluculuk Hizmetleri',
  description:
    'Ticaret, iş, tüketici, bankacılık, sigorta ve taşınmaz hukuku uyuşmazlıklarında tarafsız, gizli ve sürdürülebilir arabuluculuk hizmetleri.',
  path: '/arabuluculuk',
});

const steps = [
  { number: '01', title: 'Başvuru', description: 'Taraflardan biri veya her iki taraf birlikte arabuluculuk başvurusunda bulunur.' },
  { number: '02', title: 'Arabulucu Atanması', description: 'Arabuluculuk Daire Başkanlığı veya tarafların anlaşması ile arabulucu belirlenir.' },
  { number: '03', title: 'İlk Oturum', description: 'Arabulucu, tarafları bilgilendirir ve sürecin kurallarını açıklar.' },
  { number: '04', title: 'Müzakereler', description: 'Taraflar, arabulucunun rehberliğinde uyuşmazlık konularını görüşür.' },
  { number: '05', title: 'Sonuç', description: 'Anlaşma sağlanırsa tutanak düzenlenir; sağlanamazsa son tutanak hazırlanır.' },
];

const faqs = [
  {
    question: 'Arabuluculuk zorunlu mu?',
    answer:
      'İş hukuku, ticaret hukuku, tüketici hukuku ve kira/taşınmaz uyuşmazlıkları gibi belirli dava türlerinde arabuluculuğa başvuru dava şartı olarak düzenlenmiştir. Bunun dışında taraflar her zaman ihtiyari arabuluculuğa başvurabilir.',
  },
  {
    question: 'Arabuluculuk süreci ne kadar sürer?',
    answer:
      'Zorunlu arabuluculukta süre genellikle ilk oturumdan itibaren kanunda öngörülen haftalık sürelerle sınırlandırılmıştır. İhtiyari arabuluculukta ise süre tarafların iradesine bağlıdır.',
  },
  {
    question: 'Arabuluculukta anlaşma zorunlu mu?',
    answer:
      'Hayır. Arabuluculuk gönüllülük esasına dayanır. Taraflar istedikleri zaman süreçten çekilebilir.',
  },
  {
    question: 'Arabuluculuk tutanağı bağlayıcı mıdır?',
    answer:
      'Tarafların anlaştığı ve imzaladığı arabuluculuk anlaşma belgesi, taraflar ve avukatları ile arabulucunun birlikte imzalaması veya icra edilebilirlik şerhi alınması halinde ilam niteliğinde belge sayılır.',
  },
];

export default function ArabuluculukPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Arabuluculuk', url: '/arabuluculuk' },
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
          <Breadcrumbs items={[{ label: 'Arabuluculuk' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <p className="text-gold tracking-[0.25em] uppercase text-xs mb-3">
            Alternatif Uyuşmazlık Çözümü
          </p>
          <h1 className="font-serif text-h1 text-ivory mb-4">Arabuluculuk</h1>
          <p className="text-ivory/75 text-body-lg max-w-2xl">
            Ticaret, iş, tüketici, bankacılık, sigorta ve taşınmaz hukuku uyuşmazlıklarında
            etkin ve sürdürülebilir çözüm.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="article-container space-y-5">
          <h2 className="font-serif text-h2 text-forest-dark mb-4">
            Arabuluculuk Faaliyetlerimiz
          </h2>
          <div className="gold-separator-left mb-6" />
          <p className="text-charcoal/75 text-body-lg leading-relaxed">
            <strong>Gülbahar Gedikoğlu Arslantaş</strong>, arabuluculuk faaliyetlerini{' '}
            <strong>ticaret hukuku</strong>, <strong>iş hukuku</strong>,{' '}
            <strong>tüketici hukuku</strong>, <strong>bankacılık ve sigorta hukuku</strong>{' '}
            başta olmak üzere özel hukukun pek çok alanında yürütmektedir.
          </p>
          <p className="text-charcoal/70 text-body leading-relaxed">
            Taraflar arasındaki ihtilafların uzun yargılama süreçlerine taşınmaksızın,
            etkin, hızlı ve sürdürülebilir mutabakatlarla çözümlenmesini hedeflemektedir.
            Ticari ilişkilerden iş uyuşmazlıklarına, finansal işlemlerden tüketici
            taleplerine kadar geniş bir yelpazede tarafsız arabuluculuk hizmeti sunmaktadır.
          </p>
          <p className="text-charcoal/70 text-body leading-relaxed">
            Bunun yanı sıra <strong>taşınmaz hukukundan</strong> kaynaklanan uyuşmazlıkların
            çözümünde güçlü bir uygulama pratiğine sahiptir. Taşınmazların mülkiyeti,
            kullanımı, devri ve kira ilişkilerinden doğan ihtilaflarda tarafların hukuki
            ve ekonomik menfaatlerini dengeli biçimde gözeterek çok sayıda dosyanın uzlaşıyla
            sonuçlanmasına katkı sağlamıştır.
          </p>
          <p className="text-charcoal/70 text-body leading-relaxed">
            Her oturumda hukuki bilgi birikimini, etkin iletişim ve müzakere teknikleriyle
            birleştirerek tarafların ihtiyaçlarına yanıt veren, hakkaniyetli ve
            uygulanabilir çözümler üretmeyi esas almaktadır.
          </p>

          <div className="pt-4">
            <Link
              href="/ben-kimim#egitimler-ve-uzmanliklar"
              className="text-sm font-medium text-gold-dark underline hover:text-forest-dark transition-colors"
            >
              Arabuluculuk uzmanlık eğitimlerini inceleyin &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="gold-separator mb-6" />
            <h2 className="font-serif text-h2 text-forest-dark mb-4">Süreç Nasıl İşler?</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="flex gap-6 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 border-2 border-gold flex items-center justify-center text-gold-dark font-serif text-lg bg-white">
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-px h-full bg-gold/30 mt-2" />
                  )}
                </div>
                <div className="pt-2 pb-8">
                  <h3 className="font-serif text-xl text-forest-dark mb-2">{step.title}</h3>
                  <p className="text-charcoal/65 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="article-container">
          <div className="text-center mb-16">
            <div className="gold-separator mb-6" />
            <h2 className="font-serif text-h2 text-forest-dark mb-4">Sık Sorulan Sorular</h2>
          </div>

          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-b border-charcoal/10 pb-6">
                <h3 className="font-serif text-lg text-forest-dark mb-3">{faq.question}</h3>
                <p className="text-charcoal/65 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
