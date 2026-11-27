'use client';

import { Phone, MessageCircle } from 'lucide-react';

export default function MobileContactBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-forest-dark/95 backdrop-blur-md border-t border-gold/20 md:hidden">
      <div className="grid grid-cols-2 divide-x divide-gold/20">
        <a
          href="tel:+900000000000"
          className="flex items-center justify-center gap-2 py-3.5 text-ivory text-sm hover:text-gold transition-colors"
        >
          <Phone className="w-4 h-4 text-gold" />
          Ara
        </a>
        <a
          href="https://wa.me/900000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 text-ivory text-sm hover:text-gold transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-gold" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
