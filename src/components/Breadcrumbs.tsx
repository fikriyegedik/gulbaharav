import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: 'dark' | 'light';
}

export default function Breadcrumbs({ items, variant = 'dark' }: BreadcrumbsProps) {
  const isDark = variant === 'dark';

  return (
    <nav aria-label="İçerik haritası" className="py-2">
      <ol
        className={`flex items-center flex-wrap gap-1.5 text-xs md:text-sm ${
          isDark ? 'text-ivory/60' : 'text-charcoal/55'
        }`}
      >
        <li>
          <Link
            href="/"
            aria-label="Ana Sayfa"
            className="flex items-center hover:text-gold transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1.5">
            <ChevronRight
              className={`w-3 h-3 ${isDark ? 'text-ivory/30' : 'text-charcoal/30'}`}
            />
            {item.href ? (
              <Link href={item.href} className="hover:text-gold transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className={isDark ? 'text-ivory/90 font-medium' : 'text-charcoal/85 font-medium'}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
