import { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import CTASection from '@/components/CTASection';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Ben Kimim?',
  description: 'Avukat, arabulucu ve uzlaştırmacı olarak mesleki geçmişim, eğitimim ve profesyonel yaklaşımım hakkında bilgi edinin.',
  path: '/ben-kimim',
});

export default function BenKimimPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-forest-dark pt-32 pb-16">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Ben Kimim?' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <h1 className="font-serif text-h1 text-ivory mb-4">Ben Kimim?</h1>
          <p className="text-ivory/60 text-body-lg max-w-2xl">
            Hukuki süreçlerde güvenilir çözüm ortağınız.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Portrait Column */}
            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <div className="relative aspect-[3/4] bg-forest/5 mb-6">
                  <div className="absolute inset-0 flex items-center justify-center flex-col gap-3">
                    <div className="w-20 h-20 rounded-full bg-forest/10 flex items-center justify-center">
                      <span className="text-forest/40 text-3xl font-serif">G</span>
                    </div>
                    <span className="text-forest/30 text-sm">[[PLACEHOLDER: Fotoğraf]]</span>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="space-y-4 border-t border-charcoal/5 pt-6">
                  <div>
                    <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-1">Unvan</p>
                    <p className="text-charcoal font-medium">Avukat / Arabulucu / Uzlaştırmacı</p>
                  </div>
                  <div>
                    <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-1">Baro</p>
                    <p className="text-charcoal">[[PLACEHOLDER: Baro Bilgisi]]</p>
                  </div>
                  <div>
                    <p className="text-xs text-charcoal/40 uppercase tracking-wider mb-1">Sicil No</p>
                    <p className="text-charcoal">[[PLACEHOLDER: Sicil No]]</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-2 space-y-12">
              {/* Biography */}
              <div>
                <h2 className="font-serif text-h3 text-forest-dark mb-4">Mesleki Geçmiş</h2>
                <div className="gold-separator-left mb-6" />
                <p className="text-charcoal/70 text-body-lg leading-relaxed mb-4">
                  [[PLACEHOLDER: Avukatın mesleki geçmişi hakkında bilgi. Bu bölüm, avukatın
                  kariyerine başlama süreci, hangi alanlarda uzmanlaştığı ve mesleki deneyimleri
                  hakkında bilgi içerecektir.]]
                </p>
                <p className="text-charcoal/60 text-body leading-relaxed">
                  [[PLACEHOLDER: Ek bilgiler, mesleki motivasyon ve hukuka bakış açısı.]]
                </p>
              </div>

              {/* Education */}
              <div>
                <h2 className="font-serif text-h3 text-forest-dark mb-4">Eğitim</h2>
                <div className="gold-separator-left mb-6" />
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-ivory/50 border-l-2 border-gold">
                    <div>
                      <h3 className="font-medium text-charcoal">[[PLACEHOLDER: Üniversite]]</h3>
                      <p className="text-sm text-charcoal/60">[[PLACEHOLDER: Hukuk Fakültesi]]</p>
                      <p className="text-xs text-charcoal/40 mt-1">[[PLACEHOLDER: Tarih]]</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-ivory/50 border-l-2 border-gold">
                    <div>
                      <h3 className="font-medium text-charcoal">[[PLACEHOLDER: Lisansüstü / Sertifika]]</h3>
                      <p className="text-sm text-charcoal/60">[[PLACEHOLDER: Program Adı]]</p>
                      <p className="text-xs text-charcoal/40 mt-1">[[PLACEHOLDER: Tarih]]</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Experience */}
              <div>
                <h2 className="font-serif text-h3 text-forest-dark mb-4">Mesleki Deneyim</h2>
                <div className="gold-separator-left mb-6" />
                <div className="space-y-4">
                  <div className="p-4 bg-ivory/50 border-l-2 border-gold">
                    <h3 className="font-medium text-charcoal">[[PLACEHOLDER: Pozisyon / Görev]]</h3>
                    <p className="text-sm text-charcoal/60">[[PLACEHOLDER: Kurum / Ofis]]</p>
                    <p className="text-xs text-charcoal/40 mt-1">[[PLACEHOLDER: Tarih Aralığı]]</p>
                  </div>
                </div>
              </div>

              {/* Mediation & Conciliation */}
              <div>
                <h2 className="font-serif text-h3 text-forest-dark mb-4">Arabuluculuk ve Uzlaştırma Yetkinlikleri</h2>
                <div className="gold-separator-left mb-6" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-ivory/50 border-l-2 border-gold">
                    <h3 className="font-medium text-charcoal text-sm">Arabuluculuk Sicil Kaydı</h3>
                    <p className="text-sm text-charcoal/60">[[PLACEHOLDER: Sicil bilgisi]]</p>
                  </div>
                  <div className="p-4 bg-ivory/50 border-l-2 border-gold">
                    <h3 className="font-medium text-charcoal text-sm">Uzlaştırmacı Sicil Kaydı</h3>
                    <p className="text-sm text-charcoal/60">[[PLACEHOLDER: Sicil bilgisi]]</p>
                  </div>
                </div>
              </div>

              {/* Professional Philosophy */}
              <div>
                <h2 className="font-serif text-h3 text-forest-dark mb-4">Profesyonel Yaklaşım</h2>
                <div className="gold-separator-left mb-6" />
                <blockquote className="border-l-2 border-gold pl-6 py-2">
                  <p className="text-charcoal/70 text-body-lg italic leading-relaxed">
                    &ldquo;Her müvekkil ve her dava benzersizdir. Hukuki süreçlerde en doğru
                    sonuca ulaşmak için titiz bir analiz, açık iletişim ve etik bir yaklaşım
                    temel ilkelerimdir.&rdquo;
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
