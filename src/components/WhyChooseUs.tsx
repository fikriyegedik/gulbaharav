'use client';

import { Shield, Scale, Eye, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const values = [
  {
    icon: Shield,
    title: 'Gizlilik',
    description: 'Müvekkil bilgileri ve dava süreçleri en üst düzeyde gizlilikle korunur.',
  },
  {
    icon: Scale,
    title: 'Mesleki Etik',
    description: 'Avukatlık meslek kurallarına ve etik ilkelere tam bağlılıkla hareket ederiz.',
  },
  {
    icon: Eye,
    title: 'Titiz Hukuki Değerlendirme',
    description: 'Her dava ve hukuki mesele, kapsamlı bir inceleme ve analiz sürecinden geçirilir.',
  },
  {
    icon: MessageSquare,
    title: 'Şeffaf İletişim',
    description: 'Sürecin her aşamasında müvekkillerimizi açık ve anlaşılır şekilde bilgilendiririz.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-16">
          <div className="gold-separator mb-6" />
          <h2 className="font-serif text-h2 text-forest-dark mb-4">
            Profesyonel Yaklaşımımız
          </h2>
          <p className="text-charcoal/60 max-w-xl mx-auto">
            Hukuki hizmetlerimizde temel aldığımız değerler ve ilkeler.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-6 border border-gold/30 flex items-center justify-center group-hover:bg-gold/10 transition-colors duration-300">
                <value.icon className="w-7 h-7 text-gold" />
              </div>
              <h3 className="font-serif text-lg text-forest-dark mb-3">{value.title}</h3>
              <p className="text-charcoal/50 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
