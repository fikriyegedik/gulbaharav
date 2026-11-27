'use client';

import { useState, useEffect } from 'react';
import { List, ChevronDown } from 'lucide-react';
import type { ArticleHeading } from '@/types/article';

interface ArticleTableOfContentsProps {
  headings: ArticleHeading[];
  variant?: 'desktop' | 'mobile';
}

export default function ArticleTableOfContents({
  headings,
  variant = 'desktop',
}: ArticleTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '');
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-100px 0px -65% 0px', threshold: 0.1 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  if (variant === 'mobile') {
    return (
      <div className="lg:hidden mb-8 border border-charcoal/10 bg-ivory/70">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className="w-full flex items-center justify-between px-5 py-4 text-left"
        >
          <span className="flex items-center gap-2.5 font-serif text-lg text-forest-dark">
            <List className="w-4 h-4 text-gold-dark" />
            İçindekiler
          </span>
          <ChevronDown
            className={`w-4 h-4 text-charcoal/60 transition-transform duration-300 ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
        {isOpen && (
          <nav aria-label="Makale içindekiler" className="px-5 pb-5 border-t border-charcoal/5 pt-3">
            <ul className="space-y-2.5">
              {headings.map((heading) => (
                <li key={heading.id} className={heading.level === 3 ? 'pl-4' : ''}>
                  <a
                    href={`#${heading.id}`}
                    onClick={() => setIsOpen(false)}
                    className={`block text-sm transition-colors ${
                      activeId === heading.id
                        ? 'text-gold-dark font-medium'
                        : 'text-charcoal/70 hover:text-forest-dark'
                    }`}
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    );
  }

  return (
    <div className="bg-ivory/70 border border-charcoal/10 p-6">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-charcoal/10">
        <List className="w-4 h-4 text-gold-dark" />
        <h2 className="font-serif text-lg text-forest-dark">İçindekiler</h2>
      </div>
      <nav aria-label="Makale içindekiler">
        <ul className="space-y-2.5">
          {headings.map((heading) => {
            const isActive = activeId === heading.id;
            return (
              <li
                key={heading.id}
                className={heading.level === 3 ? 'pl-4 border-l border-charcoal/10' : ''}
              >
                <a
                  href={`#${heading.id}`}
                  className={`block text-sm leading-snug transition-colors ${
                    isActive
                      ? 'text-forest-dark font-semibold border-l-2 border-gold pl-2.5 -ml-2.5'
                      : 'text-charcoal/65 hover:text-forest-dark'
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
