'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 text-xs uppercase tracking-wider px-4 py-2 border border-charcoal/15 text-charcoal/70 hover:border-gold hover:text-forest-dark transition-colors"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-forest" />
          Bağlantı Kopyalandı
        </>
      ) : (
        <>
          <Share2 className="w-3.5 h-3.5 text-gold-dark" />
          Bağlantıyı Paylaş
        </>
      )}
    </button>
  );
}
