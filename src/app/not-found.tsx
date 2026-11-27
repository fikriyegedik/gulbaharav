import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-ivory">
      <div className="text-center px-6">
        <div className="gold-separator mb-6" />
        <h1 className="font-serif text-display text-forest-dark mb-4">404</h1>
        <h2 className="font-serif text-h3 text-charcoal/70 mb-6">Sayfa Bulunamadı</h2>
        <p className="text-charcoal/50 mb-10 max-w-md mx-auto">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir.
        </p>
        <Link href="/" className="btn-dark">
          Ana Sayfaya Dön
        </Link>
      </div>
    </section>
  );
}
