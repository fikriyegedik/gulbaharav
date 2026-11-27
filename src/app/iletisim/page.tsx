import { Metadata } from 'next';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'İletişim',
  description: 'Hukuki danışmanlık ve randevu talepleriniz için bize ulaşın. Avukatlık, arabuluculuk ve uzlaştırma hizmetleri.',
  path: '/iletisim',
});

export default function IletisimPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-forest-dark pt-32 pb-16">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'İletişim' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <h1 className="font-serif text-h1 text-ivory mb-4">İletişim</h1>
          <p className="text-ivory/60 text-body-lg max-w-2xl">
            Hukuki danışmanlık ve randevu talepleriniz için bizimle iletişime geçebilirsiniz.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="font-serif text-h3 text-forest-dark mb-6">İletişim Bilgileri</h2>
              <div className="gold-separator-left mb-8" />

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal text-sm mb-1">Ofis Adresi</h3>
                    <p className="text-charcoal/60 text-sm leading-relaxed">
                      [[PLACEHOLDER: Ofis Adresi]]
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal text-sm mb-1">Telefon</h3>
                    <a
                      href="tel:+900000000000"
                      className="text-charcoal/60 text-sm hover:text-gold transition-colors"
                    >
                      [[PLACEHOLDER: Telefon Numarası]]
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal text-sm mb-1">E-posta</h3>
                    <a
                      href="mailto:info@gulbaharav.com"
                      className="text-charcoal/60 text-sm hover:text-gold transition-colors"
                    >
                      [[PLACEHOLDER: E-posta Adresi]]
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-medium text-charcoal text-sm mb-1">WhatsApp</h3>
                    <a
                      href="https://wa.me/900000000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal/60 text-sm hover:text-gold transition-colors"
                    >
                      WhatsApp ile İletişim
                    </a>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 aspect-square bg-forest/5 border border-charcoal/5 flex items-center justify-center">
                <span className="text-charcoal/30 text-sm">[[PLACEHOLDER: Google Maps]]</span>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="font-serif text-h3 text-forest-dark mb-6">Bize Yazın</h2>
              <div className="gold-separator-left mb-8" />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
