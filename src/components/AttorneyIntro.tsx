'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';

const LINKEDIN_URL =
  'https://www.linkedin.com/in/g%C3%BClbahar-gediko%C4%9Flu-arslanta%C5%9F-475a38437/';

export default function AttorneyIntro() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Editorial Office / Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:mx-0 bg-forest-dark overflow-hidden border border-charcoal/10 shadow-lg">
              <Image
                src="/images/office-portrait.jpg"
                alt="Av. Gülbahar Gedikoğlu Arslantaş Hukuk Bürosu"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/40 via-transparent to-transparent" />
              <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-gold/25 -z-10" />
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
            <p className="text-gold-dark tracking-[0.2em] uppercase text-xs font-semibold mb-3">
              Hakkımda
            </p>
            <h2 className="font-serif text-h2 text-forest-dark mb-6">
              Av. Gülbahar Gedikoğlu Arslantaş
            </h2>
            <p className="text-charcoal/75 text-body-lg leading-relaxed mb-5">
              2016 yılında Ankara Üniversitesi Hukuk Fakültesi’nden mezun olan Gülbahar
              Gedikoğlu Arslantaş, mezuniyetinin ardından kendi hukuk bürosunu kurarak
              bağımsız bir hukuk pratiği içerisinde çalışma hayatına başlamıştır.
            </p>
            <p className="text-charcoal/65 text-body leading-relaxed mb-8">
              Başta miras hukuku, vakıflar hukuku, aile hukuku ve gayrimenkul hukuku olmak
              üzere nitelikli dosyalarda hukuki danışmanlık ve temsil sunmakta; mahkemeler
              nezdinde üstlendiği tereke temsilciliği ve kayyımlık görevlerinin yanı sıra
              arabuluculuk, uzlaştırmacılık ve bilirkişilik faaliyetlerini de yürütmektedir.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/ben-kimim" className="btn-dark group">
                Ben Kimim?
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-charcoal/15 text-xs uppercase tracking-[0.15em] text-charcoal/75 hover:border-gold hover:text-forest-dark transition-colors"
              >
                <Linkedin className="w-4 h-4 text-gold-dark" />
                LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
