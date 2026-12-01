import { Metadata } from 'next';
import { MapPin, Phone, Mail, MessageCircle, Linkedin } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo';

const LINKEDIN_URL =
  'https://www.linkedin.com/in/g%C3%BClbahar-gediko%C4%9Flu-arslanta%C5%9F-475a38437/';

export const metadata: Metadata = generateSEO({
  title: 'İletişim & Randevu',
  description:
    'Av. Gülbahar Gedikoğlu Arslantaş Hukuk & Arabuluculuk Bürosu — Gürsel Mah. Kağıthane Cad. No: 26/2 Kat: 4 D: 28 Kağıthane / İstanbul. Danışmanlık ve miras hukuku özel araştırmalarınız için randevu alınız.',
  path: '/iletisim',
});

export default function IletisimPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Ana Sayfa', url: '/' },
    { name: 'İletişim', url: '/iletisim' },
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
          <Breadcrumbs items={[{ label: 'İletişim' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <p className="text-gold tracking-[0.25em] uppercase text-xs mb-3">
            Randevu &amp; Danışmanlık
          </p>
          <h1 className="font-serif text-h1 text-ivory mb-4">İletişim</h1>
          <p className="text-ivory/75 text-body-lg max-w-2xl">
            Danışmanlık ve miras hukuku alanında özel araştırmalarınız ile hukuki
            süreçleriniz için randevu alabilirsiniz.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="font-serif text-h3 text-forest-dark mb-6">
                İletişim Bilgileri
              </h2>
              <div className="gold-separator-left mb-8" />

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/40 bg-white flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h3 className="font-medium text-forest-dark text-sm mb-1">
                      Ofis Adresi
                    </h3>
                    <p className="text-charcoal/75 text-sm leading-relaxed">
                      Gürsel Mah. Kağıthane Cad. No: 26/2 Kat: 4 D: 28
                      <br />
                      Kağıthane / İstanbul
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/40 bg-white flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h3 className="font-medium text-forest-dark text-sm mb-1">Telefon</h3>
                    <a
                      href="tel:+905340652961"
                      className="text-charcoal/75 text-sm hover:text-gold-dark transition-colors"
                    >
                      0534 065 29 61
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/40 bg-white flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h3 className="font-medium text-forest-dark text-sm mb-1">E-posta</h3>
                    <a
                      href="mailto:av.gulbahargedikoglu@gmail.com"
                      className="text-charcoal/75 text-sm hover:text-gold-dark transition-colors break-all"
                    >
                      av.gulbahargedikoglu@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/40 bg-white flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h3 className="font-medium text-forest-dark text-sm mb-1">WhatsApp</h3>
                    <a
                      href="https://wa.me/905340652961"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal/75 text-sm hover:text-gold-dark transition-colors"
                    >
                      WhatsApp ile İletişim (0534 065 29 61)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 border border-gold/40 bg-white flex items-center justify-center flex-shrink-0">
                    <Linkedin className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h3 className="font-medium text-forest-dark text-sm mb-1">LinkedIn</h3>
                    <a
                      href={LINKEDIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal/70 text-sm hover:text-gold-dark transition-colors underline"
                    >
                      Av. Gülbahar Gedikoğlu Arslantaş
                    </a>
                  </div>
                </div>
              </div>

              {/* Google Maps Embed for Kağıthane Office */}
              <div className="mt-8 aspect-square bg-white border border-charcoal/10 overflow-hidden">
                <iframe
                  title="Ofis Konumu - Gürsel Mah. Kağıthane Cad. No: 26/2 Kağıthane İstanbul"
                  src="https://maps.google.com/maps?q=G%C3%BCrsel%20Mah.%20Ka%C4%9F%C4%B1thane%20Cad.%20No%2026%2C%20Ka%C4%9F%C4%B1thane%2C%20%C4%B0stanbul&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <h2 className="font-serif text-h3 text-forest-dark mb-3">
                Randevu ve İletişim Formu
              </h2>
              <p className="text-charcoal/65 text-sm mb-6">
                Danışmanlık ve miras hukuku alanında özel araştırmalarınız için randevu
                talebinizi aşağıdaki form üzerinden iletebilirsiniz.
              </p>
              <div className="gold-separator-left mb-8" />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
