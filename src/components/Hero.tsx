'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-forest-dark overflow-hidden pt-24 pb-20">
      {/* Editorial Hero Background Photography */}
      <Image
        src="/images/hero-office.jpg"
        alt="Av. Gülbahar Gedikoğlu Arslantaş Hukuk ve Arabuluculuk Bürosu"
        fill
        priority
        quality={85}
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />

      {/* Deep Forest Green Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-dark/85 via-forest-dark/75 to-forest-dark/95" />

      {/* Decorative gold lines */}
      <div className="absolute top-0 left-0 w-px h-40 bg-gradient-to-b from-gold/40 to-transparent ml-12 hidden lg:block z-10" />
      <div className="absolute bottom-0 right-0 w-px h-40 bg-gradient-to-t from-gold/40 to-transparent mr-12 hidden lg:block z-10" />
      <div className="absolute top-24 right-0 w-40 h-px bg-gradient-to-l from-gold/40 to-transparent hidden lg:block z-10" />

      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="max-w-4xl mx-auto"
        >
          {/* Top decorative element */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '4rem' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-px bg-gold mx-auto mb-8"
          />

          {/* Pre-heading */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-gold tracking-[0.28em] uppercase text-xs md:text-sm mb-6"
          >
            Avukatlık &middot; Arabuluculuk &middot; Uzlaştırma &middot; Bilirkişilik
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4 }}
            className="font-serif text-4xl sm:text-5xl lg:text-display text-ivory mb-8 text-balance"
          >
            Hukukun Gücü,
            <br />
            <span className="text-gold">Güvenin Temelinde.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.55 }}
            className="text-ivory/80 text-body-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Av. Gülbahar Gedikoğlu Arslantaş — Miras, aile ve gayrimenkul hukuku başta olmak
            üzere hukuki danışmanlık ve alternatif uyuşmazlık çözüm hizmetleriyle yanınızdayız.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/iletisim" className="btn-primary group w-full sm:w-auto">
              İletişime Geçin
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/avukatlik" className="btn-secondary w-full sm:w-auto">
              Hizmet Alanlarımız
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5 text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
