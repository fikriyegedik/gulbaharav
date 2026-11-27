'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import ArticleCard from './ArticleCard';
import type { Article } from '@/types/article';

interface FeaturedArticlesProps {
  articles: Article[];
}

export default function FeaturedArticles({ articles }: FeaturedArticlesProps) {
  if (articles.length === 0) return null;

  const featured = articles[0];
  const rest = articles.slice(1, 4);

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="gold-separator mb-6" />
          <h2 className="font-serif text-h2 text-forest-dark mb-4">
            Güncel Çalışmalarımız
          </h2>
          <p className="text-charcoal/60 max-w-xl mx-auto">
            Hukuki konularda bilgilendirici makaleler ve güncel gelişmeler.
          </p>
        </div>

        {/* Featured + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Featured Article */}
          <ArticleCard article={featured} featured />

          {/* Smaller Articles */}
          <div className="flex flex-col gap-6">
            {rest.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <Link href="/calismalarimiz" className="btn-dark group">
            Tüm Çalışmaları Görüntüle
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
