'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Clock, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDate } from '@/lib/utils';
import type { Article } from '@/types/article';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const coverSrc = article.featuredImage || '/images/legal-library.jpg';
  const coverAlt = article.featuredImageAlt || article.title;

  if (featured) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.55 }}
        className="group h-full"
      >
        <Link href={`/calismalarimiz/${article.slug}`} className="block h-full">
          <div className="relative bg-white border border-charcoal/10 overflow-hidden h-full flex flex-col transition-all duration-500 hover:shadow-xl hover:border-gold/40">
            <div className="relative h-64 md:h-80 bg-forest-dark overflow-hidden">
              <Image
                src={coverSrc}
                alt={coverAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/70 via-forest-dark/15 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="inline-block bg-gold text-forest-dark text-xs font-semibold tracking-wider uppercase px-3 py-1">
                  {article.category}
                </span>
              </div>
            </div>

            <div className="p-6 md:p-8 flex-1 flex flex-col">
              <div className="flex items-center gap-4 text-charcoal/55 text-xs mb-4">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                  {formatDate(article.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gold-dark" />
                  {article.readingTime} dk okuma
                </span>
              </div>

              <h3 className="font-serif text-h3 text-forest-dark mb-3 group-hover:text-gold-dark transition-colors duration-300">
                {article.title}
              </h3>

              <p className="text-charcoal/65 leading-relaxed mb-6 flex-1">
                {article.excerpt}
              </p>

              <div className="flex items-center text-gold-dark text-xs font-semibold tracking-[0.15em] uppercase group-hover:gap-3 gap-2 transition-all duration-300 pt-4 border-t border-charcoal/5">
                Devamını Oku
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.45 }}
      className="group h-full"
    >
      <Link href={`/calismalarimiz/${article.slug}`} className="block h-full">
        <div className="relative bg-white border border-charcoal/10 overflow-hidden h-full flex flex-col transition-all duration-500 hover:shadow-lg hover:border-gold/40 hover:-translate-y-1">
          <div className="relative h-44 bg-forest-dark overflow-hidden">
            <Image
              src={coverSrc}
              alt={coverAlt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/60 via-transparent to-transparent" />
            <div className="absolute top-3 left-3">
              <span className="inline-block bg-gold text-forest-dark text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5">
                {article.category}
              </span>
            </div>
          </div>

          <div className="p-5 md:p-6 flex-1 flex flex-col">
            <div className="flex items-center gap-3 text-charcoal/50 text-xs mb-2.5">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-gold-dark" />
                {formatDate(article.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-gold-dark" />
                {article.readingTime} dk
              </span>
            </div>

            <h3 className="font-serif text-lg text-forest-dark mb-2 group-hover:text-gold-dark transition-colors duration-300 line-clamp-2">
              {article.title}
            </h3>

            <p className="text-charcoal/60 text-sm leading-relaxed line-clamp-3 flex-1">
              {article.excerpt}
            </p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
