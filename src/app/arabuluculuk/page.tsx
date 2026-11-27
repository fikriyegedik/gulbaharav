import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTASection from '@/components/CTASection';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Arabuluculuk Hizmetleri',
  description: 'Profesyonel arabuluculuk hizmetleri. Zorunlu ve ihtiyari arabuluculuk süreçlerinde tarafsız, gizli ve etkin çözüm.',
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
    answer: 'Bazı dava türlerinde (iş hukuku, ticaret hukuku, tüketici hukuku gibi) arabuluculuğa başvuru dava şartı olarak düzenlenmiştir. Bunun dışında taraflar her zaman ihtiyari arabuluculuğa başvurabilir.',
  },
  {
    question: 'Arabuluculuk süreci ne kadar sürer?',
    answer: 'Zorunlu arabuluculukta süre genellikle ilk oturumdan itibaren belirli hafta süreleri ile sınırlandırılmıştır. İhtiyari arabuluculukta ise süre tarafların iradesine bağlıdır.',
  },
  {
    question: 'Arabuluculukta anlaşma zorunlu mu?',
    answer: 'Hayır. Arabuluculuk gönüllülük esasına dayanır. Taraflar istedikleri zaman süreçten çekilebilir.',
  },
  {
    question: 'Arabuluculuk tutanağı bağlayıcı mıdır?',
    answer: 'Tarafların anlaştığı ve imzaladığı arabuluculuk anlaşma belgesi, icra edilebilirlik şerhi alınması halinde ilam niteliğinde belge sayılır.',
  },
];

export default function ArabuluculukPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-forest-dark pt-32 pb-16">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Arabuluculuk' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <h1 className="font-serif text-h1 text-ivory mb-4">Arabuluculuk</h1>
          <p className="text-ivory/60 text-body-lg max-w-2xl">
            Uyuşmazlıkların tarafsız, gizli ve etkin bir şekilde çözülmesi
            için profesyonel arabuluculuk hizmetleri.
          </p>
        </div>
      </section>

      {/* What is Mediation */}
      <section className="section-padding bg-white">
        <div className="article-container">
          <h2 className="font-serif text-h2 text-forest-dark mb-4">Arabuluculuk Nedir?</h2>
          <div className="gold-separator-left mb-6" />
          <p className="text-charcoal/70 text-body-lg leading-relaxed mb-4">
            Arabuluculuk, sistematik teknikler uygulayarak, görüşmek ve müzakerelerde bulunmak
            amacıyla tarafları bir araya getiren, onların birbirlerini anlamalarını ve bu suretle
            çözümlerini kendilerinin üretmesini sağlamak için aralarında iletişim sürecinin
            kurulmasını gerçekleştiren, tarafların çözüm üretemediklerinin anlaşılması hâlinde
            çözüm önerisi de getirebilen, uzmanlık eğitimi almış olan tarafsız ve bağımsız bir
            üçüncü kişinin katılımıyla ve ihtiyarî olarak yürütülen uyuşmazlık çözüm yöntemidir.
          </p>
          <p className="text-charcoal/60 text-body leading-relaxed">
            6325 sayılı Hukuk Uyuşmazlıklarında Arabuluculuk Kanunu ile düzenlenen bu süreç,
            yargı yoluna başvurmadan uyuşmazlıkların çözülmesini amaçlamaktadır.
          </p>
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
                  <div className="w-12 h-12 border-2 border-gold flex items-center justify-center text-gold font-serif text-lg">
                    {step.number}
                  </div>
                  {index < steps.length - 1 && (
                    <div className="w-px h-full bg-gold/30 mt-2" />
                  )}
                </div>
                <div className="pt-2 pb-8">
                  <h3 className="font-serif text-xl text-forest-dark mb-2">{step.title}</h3>
                  <p className="text-charcoal/60 leading-relaxed">{step.description}</p>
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
              <div key={faq.question} className="border-b border-charcoal/5 pb-6">
                <h3 className="font-serif text-lg text-forest-dark mb-3">{faq.question}</h3>
                <p className="text-charcoal/60 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
