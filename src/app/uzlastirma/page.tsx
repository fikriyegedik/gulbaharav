import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTASection from '@/components/CTASection';
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Uzlaştırma Hizmetleri',
  description:
    'Ceza hukuku uyuşmazlıklarında tarafsızlık, gizlilik ve gönüllülük ilkeleri çerçevesinde barışçıl uzlaştırma süreci.',
  path: '/uzlastirma',
});

const steps = [
  { number: '01', title: 'Dosyanın İntikal Etmesi', description: 'Cumhuriyet savcısı veya mahkeme, uzlaşma kapsamındaki dosyayı uzlaştırmacıya gönderir.' },
  { number: '02', title: 'Taraflarla İletişim', description: 'Uzlaştırmacı, şüpheli/sanık ve mağdur/müşteki ile ayrı ayrı iletişime geçer.' },
  { number: '03', title: 'Bilgilendirme', description: 'Taraflara uzlaştırma süreci, hakları ve sonuçları hakkında bilgi verilir.' },
  { number: '04', title: 'Uzlaşma Görüşmeleri', description: 'Taraflar uzlaştırmacının rehberliğinde bir araya gelir veya ayrı görüşmeler yapılır.' },
  { number: '05', title: 'Sonuç ve Rapor', description: 'Uzlaşma sağlanırsa rapor düzenlenir; sağlanamazsa bu durum tutanağa bağlanır.' },
];

const faqs = [
  {
    question: 'Uzlaştırma ile arabuluculuk arasındaki fark nedir?',
    answer:
      'Arabuluculuk özel hukuk (hukuk davaları) uyuşmazlıklarında uygulanan bir çözüm yöntemidir. Uzlaştırma ise ceza hukukunda, belirli suç tipleri için öngörülmüş bir alternatif çözüm yöntemidir.',
  },
  {
    question: 'Hangi suçlar uzlaştırmaya tabidir?',
    answer:
      'Soruşturulması ve kovuşturulması şikâyete bağlı suçlar ile kanunda açıkça uzlaştırma kapsamına alınmış suçlar uzlaşmaya tabidir. Detaylar için 5271 sayılı CMK m. 253 ve ilgili mevzuata bakılmalıdır.',
  },
  {
    question: 'Uzlaştırma zorunlu mu?',
    answer:
      'Uzlaşmaya tabi suçlarda uzlaştırma girişiminde bulunulması zorunludur; ancak tarafların uzlaşması zorunlu değildir. Taraflar sürece katılmayı veya uzlaşmayı reddedebilir.',
  },
  {
    question: 'Uzlaşma sağlanırsa ne olur?',
    answer:
      'Uzlaşma sağlanması halinde, soruşturma aşamasında kovuşturmaya yer olmadığına, kovuşturma aşamasında ise davanın düşmesine karar verilir.',
  },
];

export default function UzlastirmaPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'Uzlaştırma', url: '/uzlastirma' },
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
          <Breadcrumbs items={[{ label: 'Uzlaştırma' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <p className="text-gold tracking-[0.25em] uppercase text-xs mb-3">
            Ceza Hukukunda Onarıcı Adalet
          </p>
          <h1 className="font-serif text-h1 text-ivory mb-4">Uzlaştırma</h1>
          <p className="text-ivory/75 text-body-lg max-w-2xl">
            Ceza hukukunda uzlaşmaya elverişli suçlarda, yasal çerçevede
            yapılandırılmış barışçıl çözüm süreci.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="article-container space-y-5">
          <h2 className="font-serif text-h2 text-forest-dark mb-4">
            Uzlaştırma Faaliyetlerimiz
          </h2>
          <div className="gold-separator-left mb-6" />
          <p className="text-charcoal/75 text-body-lg leading-relaxed">
            Çok yönlü hukuk pratiği ve sürekli mesleki gelişim anlayışı doğrultusunda{' '}
            <strong>Gülbahar Gedikoğlu Arslantaş</strong>, avukatlık ve arabuluculuk
            çalışmalarının yanında uzlaştırmacılık görevini de aktif olarak yürütmektedir.
          </p>
          <p className="text-charcoal/70 text-body leading-relaxed">
            Ceza hukuku kapsamında uzlaşmaya tabi uyuşmazlıklarda, tarafların karşılıklı
            iletişimi ve özgür iradeleriyle uzlaşıya ulaşmalarına rehberlik ederek onarıcı
            adalet sürecine katkı sağlamaktadır.
          </p>
          <p className="text-charcoal/70 text-body leading-relaxed">
            5271 sayılı Ceza Muhakemesi Kanunu’nun 253–255. maddeleri çerçevesinde
            yürütülen bu süreçte <strong>tarafsızlık</strong>, <strong>gizlilik</strong> ve{' '}
            <strong>gönüllülük</strong> ilkelerini temel alarak yapıcı bir diyalog zemini
            oluşturmayı ve ihtilafların hukukun öngördüğü sınırlar içinde barışçıl biçimde
            çözüme kavuşturulmasını amaçlamaktadır.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          <div className="text-center mb-16">
            <div className="gold-separator mb-6" />
            <h2 className="font-serif text-h2 text-forest-dark mb-4">Uzlaştırma Süreci</h2>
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
