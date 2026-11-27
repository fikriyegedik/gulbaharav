'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Scale, Handshake, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    icon: Scale,
    title: 'Avukatlık',
    image: '/images/courthouse.jpg',
    imageAlt: 'Adliye mimarisi ve avukatlık hizmetleri',
    description:
      'Profesyonel hukuki temsil, danışmanlık ve uyuşmazlık çözümü hizmetleri ile haklarınızı etkin bir şekilde savunuyoruz.',
    href: '/avukatlik',
  },
  {
    icon: Handshake,
    title: 'Arabuluculuk',
    image: '/images/mediation-room.jpg',
    imageAlt: 'Arabuluculuk görüşme odası',
    description:
      'Tarafsızlık, gizlilik ve etkin iletişim ilkeleriyle alternatif uyuşmazlık çözüm yöntemlerinde profesyonel destek sağlıyoruz.',
    href: '/arabuluculuk',
  },
  {
    icon: ShieldCheck,
    title: 'Uzlaştırma',
    image: '/images/legal-library.jpg',
    imageAlt: 'Hukuk kütüphanesi ve uzlaştırma mevzuatı',
    description:
      'Ceza hukukunda uzlaşmaya elverişli suçlarda, yasal çerçevede yapılandırılmış bir çözüm süreci yürütüyoruz.',
    href: '/uzlastirma',
  },
];

export default function ServiceCard() {
  return (
    <section className="section-padding bg-ivory">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="gold-separator mb-6" />
          <h2 className="font-serif text-h2 text-forest-dark mb-4">
            Hizmet Alanlarımız
          </h2>
          <p className="text-charcoal/65 max-w-xl mx-auto">
            Hukuki ihtiyaçlarınıza uygun, profesyonel ve güvenilir çözümler sunuyoruz.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
            >
              <Link href={service.href} className="group block h-full">
                <div className="relative bg-white border border-charcoal/10 h-full flex flex-col overflow-hidden transition-all duration-500 hover:shadow-xl hover:border-gold/40 hover:-translate-y-1">
                  {/* Editorial Visual */}
                  <div className="relative h-48 overflow-hidden bg-forest-dark">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/70 via-forest-dark/20 to-transparent" />
                    <div className="absolute bottom-4 left-6 flex items-center gap-2.5">
                      <div className="w-9 h-9 bg-forest-dark/90 border border-gold/40 flex items-center justify-center">
                        <service.icon className="w-4 h-4 text-gold" />
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-7 md:p-8 flex-1 flex flex-col">
                    <h3 className="font-serif text-h3 text-forest-dark mb-3 group-hover:text-gold-dark transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-charcoal/65 text-body leading-relaxed mb-6 flex-1">
                      {service.description}
                    </p>

                    <div className="flex items-center text-gold-dark text-xs font-semibold tracking-[0.15em] uppercase group-hover:gap-3 gap-2 transition-all duration-300 pt-4 border-t border-charcoal/5">
                      Detaylı Bilgi
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
