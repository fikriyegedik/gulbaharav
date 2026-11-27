'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Ben Kimim?', href: '/ben-kimim' },
  { label: 'Avukatlık', href: '/avukatlik' },
  { label: 'Arabuluculuk', href: '/arabuluculuk' },
  { label: 'Uzlaştırma', href: '/uzlastirma' },
  { label: 'Bilirkişilik', href: '/bilirkisilik' },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled || pathname !== '/'
            ? 'bg-forest-dark/95 backdrop-blur-md shadow-lg border-b border-gold/10 py-3.5'
            : 'bg-gradient-to-b from-forest-dark/85 to-transparent py-5'
        }`}
      >
        <div className="container-custom flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center group flex-shrink-0">
            <div className="flex flex-col">
              <span className="font-serif text-lg lg:text-xl text-ivory tracking-wide group-hover:text-gold transition-colors duration-300 whitespace-nowrap">
                Av. Gülbahar Gedikoğlu Arslantaş
              </span>
              <span className="text-[10px] tracking-[0.26em] uppercase text-gold/80">
                Hukuk &amp; Arabuluculuk
              </span>
            </div>
          </Link>

          {/* Desktop Nav (6 concise items + 1 Contact/Appointment CTA) */}
          <nav aria-label="Ana menü" className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] transition-colors duration-300 tracking-wide relative group whitespace-nowrap ${
                    active ? 'text-gold font-medium' : 'text-ivory/85 hover:text-gold'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              );
            })}
            <Link
              href="/iletisim"
              className={`btn-primary text-[11px] py-2.5 px-5 ml-1 whitespace-nowrap ${
                isActive('/iletisim') ? 'bg-gold text-forest-dark' : ''
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5 mr-2" />
              İletişim
            </Link>
          </nav>

          {/* Mobile/Tablet Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-ivory hover:text-gold transition-colors p-2"
            aria-label={isMobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-forest-dark/98 backdrop-blur-lg lg:hidden"
          >
            <motion.nav
              aria-label="Mobil menü"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="flex flex-col items-center justify-center h-full gap-4 px-6"
            >
              {navLinks.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.03 * index }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-2xl font-serif transition-colors duration-300 ${
                        active ? 'text-gold' : 'text-ivory hover:text-gold'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: 0.28 }}
                className="mt-4"
              >
                <Link
                  href="/iletisim"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-primary"
                >
                  İletişim &amp; Randevu
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
