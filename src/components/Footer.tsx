import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  hizmetler: [
    { label: 'Avukatlık', href: '/avukatlik' },
    { label: 'Arabuluculuk', href: '/arabuluculuk' },
    { label: 'Uzlaştırma', href: '/uzlastirma' },
  ],
  kurumsal: [
    { label: 'Ben Kimim?', href: '/ben-kimim' },
    { label: 'Çalışmalarımız', href: '/calismalarimiz' },
    { label: 'İletişim', href: '/iletisim' },
  ],
  yasal: [
    { label: 'KVKK Aydınlatma Metni', href: '/kvkk' },
    { label: 'Gizlilik Politikası', href: '/gizlilik' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-forest-dark text-ivory border-t border-gold/15">
      {/* Main Footer */}
      <div className="container-custom py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <span className="font-serif text-2xl text-ivory">Av. Gülbahar</span>
              <br />
              <span className="text-[10px] tracking-[0.3em] uppercase text-gold/80">
                Hukuk &amp; Arabuluculuk
              </span>
            </Link>
            <p className="text-ivory/65 text-sm leading-relaxed mb-6">
              Profesyonel avukatlık, arabuluculuk ve uzlaştırma hizmetleri ile
              hukuki süreçlerinizde güvenilir çözüm ortağınız.
            </p>
            <div className="gold-separator-left" />
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg text-gold mb-6">Hizmetler</h4>
            <ul className="space-y-3">
              {footerLinks.hizmetler.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/65 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Institutional & Legal */}
          <div>
            <h4 className="font-serif text-lg text-gold mb-6">Kurumsal</h4>
            <ul className="space-y-3">
              {footerLinks.kurumsal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/65 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-serif text-lg text-gold mb-4 mt-8">Yasal</h4>
            <ul className="space-y-3">
              {footerLinks.yasal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ivory/65 hover:text-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-gold mb-6">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                <span className="text-sm text-ivory/65">
                  [[PLACEHOLDER: Ofis Adresi]]
                </span>
              </li>
              <li>
                <a
                  href="tel:+900000000000"
                  className="flex items-center gap-3 text-sm text-ivory/65 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                  [[PLACEHOLDER: Telefon]]
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@gulbaharav.com"
                  className="flex items-center gap-3 text-sm text-ivory/65 hover:text-gold transition-colors"
                >
                  <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                  [[PLACEHOLDER: E-posta]]
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar (extra bottom padding on mobile so MobileContactBar does not cover text) */}
      <div className="border-t border-ivory/10">
        <div className="container-custom pt-6 pb-24 md:py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory/50">
            © {new Date().getFullYear()} Av. Gülbahar — Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-ivory/40 text-center md:text-right">
            Bu site bilgilendirme amaçlıdır; Türkiye Barolar Birliği reklam yasağı kurallarına uygundur.
          </p>
        </div>
      </div>
    </footer>
  );
}
