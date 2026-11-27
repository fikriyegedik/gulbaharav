'use client';

import { useState, useMemo } from 'react';
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import type { Article, ArticleCategory } from '@/types/article';

interface ArticlesCatalogProps {
  articles: Article[];
  categories: ArticleCategory[];
}

const ITEMS_PER_PAGE = 6;

export default function ArticlesCatalog({ articles, categories }: ArticlesCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === 'all' || article.categorySlug === selectedCategory;
      const matchesSearch =
        !q ||
        article.title.toLocaleLowerCase('tr-TR').includes(q) ||
        article.excerpt.toLocaleLowerCase('tr-TR').includes(q) ||
        article.category.toLocaleLowerCase('tr-TR').includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [articles, selectedCategory, searchQuery]);

  const showFeatured =
    selectedCategory === 'all' && searchQuery.trim() === '' && currentPage === 1 && filteredArticles.length > 0;

  const listPool = showFeatured ? filteredArticles.slice(1) : filteredArticles;
  const totalPages = Math.max(1, Math.ceil(listPool.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedArticles = listPool.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleCategoryChange = (slug: string) => {
    setSelectedCategory(slug);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setCurrentPage(1);
  };

  return (
    <>
      {/* Filter & Search Bar */}
      <section className="bg-white border-b border-charcoal/10 sticky top-[68px] z-30 shadow-sm">
        <div className="container-custom py-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Makale veya konu ara..."
                aria-label="Makale ara"
                className="w-full pl-10 pr-9 py-2.5 text-sm border border-charcoal/15 bg-ivory/40 focus:bg-white focus:border-gold focus:outline-none transition-colors text-charcoal"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Aramayı temizle"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-charcoal"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Result count */}
            <p className="text-xs text-charcoal/55">
              Toplam <strong className="text-forest-dark">{filteredArticles.length}</strong> çalışma
              listeleniyor
            </p>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryChange('all')}
              className={`text-xs md:text-sm px-4 py-1.5 border transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-forest-dark text-ivory border-forest-dark'
                  : 'border-charcoal/15 text-charcoal/70 hover:border-gold hover:text-forest-dark'
              }`}
            >
              Tümü ({articles.length})
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`text-xs md:text-sm px-4 py-1.5 border transition-colors ${
                    active
                      ? 'bg-forest-dark text-ivory border-forest-dark'
                      : 'border-charcoal/15 text-charcoal/70 hover:border-gold hover:text-forest-dark'
                  }`}
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Articles Listing */}
      <section className="section-padding bg-ivory">
        <div className="container-custom">
          {filteredArticles.length > 0 ? (
            <>
              {showFeatured && (
                <div className="mb-12">
                  <p className="text-xs tracking-[0.2em] uppercase text-gold-dark font-semibold mb-4">
                    Öne Çıkan Çalışma
                  </p>
                  <ArticleCard article={filteredArticles[0]} featured />
                </div>
              )}

              {paginatedArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <nav
                  aria-label="Sayfalama"
                  className="flex items-center justify-center gap-2 mt-14"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => {
                      setCurrentPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 280, behavior: 'smooth' });
                    }}
                    aria-label="Önceki sayfa"
                    className="w-10 h-10 border border-charcoal/15 bg-white text-charcoal/70 flex items-center justify-center disabled:opacity-40 hover:border-gold hover:text-forest-dark transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => {
                        setCurrentPage(pageNum);
                        window.scrollTo({ top: 280, behavior: 'smooth' });
                      }}
                      className={`w-10 h-10 text-sm flex items-center justify-center border transition-colors ${
                        safePage === pageNum
                          ? 'bg-forest-dark text-ivory border-forest-dark'
                          : 'bg-white border-charcoal/15 text-charcoal/70 hover:border-gold hover:text-forest-dark'
                      }`}
                    >
                      {pageNum}
                    </button>
                  ))}

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      setCurrentPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 280, behavior: 'smooth' });
                    }}
                    aria-label="Sonraki sayfa"
                    className="w-10 h-10 border border-charcoal/15 bg-white text-charcoal/70 flex items-center justify-center disabled:opacity-40 hover:border-gold hover:text-forest-dark transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="text-center py-20 bg-white border border-charcoal/10 px-6">
              <p className="text-forest-dark font-serif text-2xl mb-3">
                Aramanızla eşleşen çalışma bulunamadı
              </p>
              <p className="text-charcoal/60 text-sm mb-6">
                Farklı bir anahtar kelime deneyebilir veya tüm kategorileri görüntüleyebilirsiniz.
              </p>
              <button type="button" onClick={resetFilters} className="btn-dark">
                Filtreleri Temizle
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
