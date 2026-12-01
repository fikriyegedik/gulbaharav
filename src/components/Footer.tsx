import Link from 'next/link';
import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';

const LINKEDIN_URL =
  'https://www.linkedin.com/in/g%C3%BClbahar-gediko%C4%9Flu-arslanta%C5%9F-475a38437/';

const footerLinks = {
  hizmetler: [
    { label: 'Avukatlık', href: '/avukatlik' },
    { label: 'Arabuluculuk', href: '/arabuluculuk' },
    { label: 'Uzlaştırma', href: '/uzlastirma' },
    { label: 'Bilirkişilik', href: '/bilirkisilik' },
  ],
  kurumsal: [
    { label: 'Ben Kimim?', href: '/ben-kimim' },
    { label: 'Eğitimler ve Uzmanlıklar', href: '/ben-kimim#egitimler-ve-uzmanliklar' },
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
              <span className="font-serif text-2xl text-ivory">
                Av. Gülbahar Gedikoğlu Arslantaş
              </span>
              <br />
              <span className="text-[10px] tracking-[0.3em] uppercase text-gold/80">
                Hukuk &amp; Arabuluculuk
              </span>
            </Link>
            <p className="text-ivory/65 text-sm leading-relaxed mb-6">
              Avukatlık, arabuluculuk, uzlaştırma ve bilirkişilik hizmetleri ile
              hukuki süreçlerinizde güvenilir çözüm ortağınız.
            </p>
            <div className="flex items-center gap-4 mb-6">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profili"
                className="inline-flex items-center gap-2 px-3.5 py-2 border border-gold/30 text-xs text-ivory/80 hover:border-gold hover:text-gold transition-colors"
              >
                <Linkedin className="w-4 h-4 text-gold" />
                LinkedIn
              </a>
            </div>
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
                <span className="text-sm text-ivory/75 leading-relaxed">
                  Gürsel Mah. Kağıthane Cad. No: 26/2 Kat: 4 D: 28 Kağıthane / İstanbul
                </span>
              </li>
              <li>
                <a
                  href="tel:+905340652961"
                  className="flex items-center gap-3 text-sm text-ivory/75 hover:text-gold transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                  0534 065 29 61
                </a>
              </li>
              <li>
                <a
                  href="mailto:av.gulbahargedikoglu@gmail.com"
                  className="flex items-center gap-3 text-sm text-ivory/75 hover:text-gold transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                  av.gulbahargedikoglu@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/10">
        <div className="container-custom pt-6 pb-24 md:py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory/50">
            © {new Date().getFullYear()} Av. Gülbahar Gedikoğlu Arslantaş — Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-ivory/40 text-center md:text-right">
            Bu site bilgilendirme amaçlıdır; Türkiye Barolar Birliği reklam yasağı kurallarına uygundur.
          </p>
        </div>
      </div>
    </footer>
  );
}
