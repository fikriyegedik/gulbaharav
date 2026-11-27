'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AttorneyIntro() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 bg-forest/5 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
                <div className="w-24 h-24 rounded-full bg-forest/10 flex items-center justify-center">
                  <span className="text-forest/40 text-4xl font-serif">G</span>
                </div>
                <span className="text-forest/30 text-sm font-serif">
                  [[PLACEHOLDER: Avukat Fotoğrafı]]
                </span>
              </div>
              {/* Decorative corner */}
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-gold/20 -z-10" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="gold-separator-left mb-6" />
            <p className="text-gold tracking-[0.2em] uppercase text-xs mb-4">Hakkımda</p>
            <h2 className="font-serif text-h2 text-forest-dark mb-6">
              Av. Gülbahar
            </h2>
            <p className="text-charcoal/70 text-body-lg leading-relaxed mb-6">
              Hukukun her alanında müvekkillerine güvenilir, etik ve titiz
              bir yaklaşımla hizmet veren bir avukat olarak, her davayı
              bireysel bir özenle ele almaktadır.
            </p>
            <p className="text-charcoal/50 text-body leading-relaxed mb-8">
              Avukatlık, arabuluculuk ve uzlaştırma alanlarında edinebildiği
              deneyim ve bilgi birikimi ile müvekkillerinin hukuki
              ihtiyaçlarına kapsamlı çözümler sunmaktadır.
            </p>
            <Link href="/ben-kimim" className="btn-dark group">
              Ben Kimim?
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
