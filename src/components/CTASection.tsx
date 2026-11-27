'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CTASection() {
  return (
    <section className="relative py-20 md:py-28 bg-forest-dark overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(194, 168, 120, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="gold-separator mb-8" />

          <h2 className="font-serif text-h2 md:text-h1 text-ivory mb-6 text-balance">
            Hukuki Süreçlerinizde
            <br />
            <span className="text-gold">Yanınızdayız</span>
          </h2>

          <p className="text-ivory/60 text-body-lg mb-10 max-w-xl mx-auto">
            Hukuki haklarınız konusunda profesyonel destek almak için
            bizimle iletişime geçebilirsiniz.
          </p>

          <Link href="/iletisim" className="btn-primary group">
            İletişime Geçin
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
