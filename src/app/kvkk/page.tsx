import { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { generateSEO } from '@/lib/seo';

export const metadata: Metadata = generateSEO({
  title: 'KVKK Aydınlatma Metni',
  description:
    '6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca kişisel verilerin işlenmesine ilişkin aydınlatma metni.',
  path: '/kvkk',
});

export default function KvkkPage() {
  return (
    <>
      <section className="bg-forest-dark pt-32 pb-16">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'KVKK Aydınlatma Metni' }]} />
          <div className="gold-separator-left mb-6 mt-4" />
          <h1 className="font-serif text-h1 text-ivory mb-4">KVKK Aydınlatma Metni</h1>
          <p className="text-ivory/70 text-body-lg max-w-2xl">
            6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında bilgilendirme.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="article-container">
          <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-forest-dark prose-p:text-charcoal/75 prose-li:text-charcoal/75">
            <h2>1. Veri Sorumlusunun Kimliği</h2>
            <p>
              6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca,
              kişisel verileriniz veri sorumlusu sıfatıyla{' '}
              <strong>Av. Gülbahar Gedikoğlu Arslantaş Hukuk &amp; Arabuluculuk Bürosu</strong>{' '}
              (Gürsel Mah. Kağıthane Cad. No: 26/2 Kat: 4 D: 28 Kağıthane / İstanbul)
              tarafından aşağıda açıklanan kapsamda işlenebilecektir.
            </p>

            <h2>2. Kişisel Verilerin İşlenme Amaçları</h2>
            <p>
              İletişim formu, e-posta veya telefon kanalları üzerinden paylaşılan ad, soyad,
              e-posta adresi, telefon numarası ve mesaj içeriği gibi kişisel verileriniz;
            </p>
            <ul>
              <li>İletişim ve randevu taleplerinizin değerlendirilmesi ve yanıtlanması,</li>
              <li>Avukatlık, arabuluculuk ve uzlaştırma hizmetlerine ilişkin ön bilgilendirme süreçlerinin yürütülmesi,</li>
              <li>Hukuki yükümlülüklerin yerine getirilmesi ve bilgi güvenliği süreçlerinin sağlanması</li>
            </ul>
            <p>amaçlarıyla sınırlı olarak işlenmektedir.</p>

            <h2>3. İşlenen Verilerin Aktarılması</h2>
            <p>
              Kişisel verileriniz, avukatlık mesleğinin sır saklama yükümlülüğü ve KVKK’nın 8. ve 9.
              maddeleri çerçevesinde, yalnızca kanunen yetkili kamu kurum ve kuruluşları ile yasal
              zorunluluk hallerinde paylaşılabilir; üçüncü kişilere ticari amaçla aktarılmaz.
            </p>

            <h2>4. Toplama Yöntemi ve Hukuki Sebep</h2>
            <p>
              Kişisel verileriniz web sitemizdeki iletişim formu, elektronik posta ve telefon
              aracılığıyla KVKK m. 5/2-c (bir sözleşmenin kurulması veya ifasıyla doğrudan doğruya
              ilgili olması), m. 5/2-f (ilgili kişinin temel hak ve özgürlüklerine zarar vermemek
              kaydıyla meşru menfaat) ve açık rıza hukuki sebeplerine dayanılarak toplanmaktadır.
            </p>

            <h2>5. İlgili Kişinin Hakları (KVKK m. 11)</h2>
            <p>
              KVKK’nın 11. maddesi uyarınca veri sorumlusuna başvurarak kişisel verilerinizin
              işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, düzeltilmesini veya
              silinmesini isteme ve kanuna aykırı işleme nedeniyle zararın giderilmesini talep
              etme haklarına sahipsiniz.
            </p>

            <p>
              Başvurularınızı{' '}
              <Link href="/iletisim" className="text-gold-dark underline">
                İletişim
              </Link>{' '}
              sayfasında yer alan iletişim kanalları üzerinden yazılı olarak iletebilirsiniz.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
