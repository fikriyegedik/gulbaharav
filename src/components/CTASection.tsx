'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="bg-forest py-14 md:py-16 border-t border-gold/20">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 border-l-2 border-gold pl-6 md:pl-8"
        >
          <div className="max-w-2xl">
            <p className="text-gold tracking-[0.22em] uppercase text-[11px] mb-2">
              Ön Görüşme &amp; Randevu
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-ivory mb-2 text-balance">
              Danışmanlık ve Miras Hukuku Alanında Özel Araştırmalarınız İçin Randevu Alınız
            </h2>
            <p className="text-ivory/70 text-sm md:text-base leading-relaxed">
              Miras hukuku, vakıflar hukuku, tereke temsilciliği ve hukuki süreçlerinizde
              titiz bir değerlendirme için bizimle iletişime geçebilirsiniz.
            </p>
          </div>

          <div className="flex-shrink-0">
            <Link href="/iletisim" className="btn-primary group whitespace-nowrap">
              Randevu Talep Et
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
