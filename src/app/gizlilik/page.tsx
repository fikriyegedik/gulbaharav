import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'Gizlilik Politikası',
  description:
    'Web sitemizi ziyaret eden kullanıcıların gizliliği, çerez kullanımı ve avukatlık meslek kurallarına ilişkin bilgilendirme.',
  path: '/gizlilik',
});

export default function GizlilikPage() {
  return (
    <>
      <section className="bg-forest-dark pt-32 pb-16">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Gizlilik Politikası' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <h1 className="font-serif text-h1 text-ivory mb-4">Gizlilik Politikası</h1>
          <p className="text-ivory/70 text-body-lg max-w-2xl">
            Web sitesi kullanım koşulları, gizlilik esasları ve bilgilendirme notu.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="article-container">
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-forest-dark prose-p:text-charcoal/75 prose-li:text-charcoal/75">
            <h2>1. Genel Bilgilendirme ve Meslek Kuralları</h2>
            <p>
              Bu web sitesi, Türkiye Barolar Birliği’nin Meslek Kuralları ve Avukatlık Reklam Yasağı
              Yönetmeliği hükümlerine uygun olarak yalnızca genel bilgilendirme amacıyla
              hazırlanmıştır. Sitede yer alan makaleler, mevzuat özetleri ve açıklamalar hukuki
              danışmanlık veya avukat-müvekkil ilişkisi tesis etme niteliği taşımaz.
            </p>

            <h2>2. Bilgilerin Gizliliği</h2>
            <p>
              Web sitemiz üzerinden iletişim formu aracılığıyla tarafımıza iletilen bilgiler gizlilik
              esasları çerçevesinde değerlendirilir. Bununla birlikte, internet üzerinden yapılan
              iletişimlerde henüz vekâlet ilişkisi kurulmadan önce gizli veya hassas dava
              bilgilerinin paylaşılmaması önemle tavsiye edilir.
            </p>

            <h2>3. Çerezler (Cookies)</h2>
            <p>
              Sitemiz, temel gezinme deneyimini ve sayfa performansını sağlamak amacıyla yalnızca
              zorunlu teknik çerezlerden yararlanmaktadır. Kullanıcıların kişisel verilerini
              pazarlama amacıyla izleyen üçüncü taraf reklam çerezleri kullanılmamaktadır.
            </p>

            <h2>4. Fikri Mülkiyet Hakları</h2>
            <p>
              Bu web sitesinde yayımlanan tüm özgün hukuki makaleler, görseller ve tasarım
              unsurları fikri mülkiyet mevzuatı kapsamında korunmaktadır. Kaynak gösterilmeksizin
              veya yazılı izin alınmaksızın ticari amaçla çoğaltılamaz ve yayımlanamaz.
            </p>

            <p>
              Kişisel verilerinizin işlenmesine ilişkin detaylı bilgi için{' '}
              <Link href="/kvkk" className="text-gold-dark underline">
                KVKK Aydınlatma Metni
              </Link>
              &apos;ni inceleyebilirsiniz.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
