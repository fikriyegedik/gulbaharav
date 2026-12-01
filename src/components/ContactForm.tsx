'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface FormState {
  status: 'idle' | 'loading' | 'success' | 'error';
  message: string;
}

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/av.gulbahargedikoglu@gmail.com';

const subjectLabels: Record<string, string> = {
  'miras-ozel-arastirma': 'Danışmanlık ve Miras Hukuku Özel Araştırma Randevusu',
  avukatlik: 'Avukatlık Hizmeti',
  arabuluculuk: 'Arabuluculuk',
  uzlastirma: 'Uzlaştırma',
  bilirkisilik: 'Bilirkişilik',
  diger: 'Diğer',
};

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    kvkkConsent: false,
    website: '', // honeypot
  });

  const [formState, setFormState] = useState<FormState>({
    status: 'idle',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.website) {
      return;
    }

    if (!formData.kvkkConsent) {
      setFormState({
        status: 'error',
        message: 'Lütfen KVKK aydınlatma metnini onaylayınız.',
      });
      return;
    }

    setFormState({ status: 'loading', message: '' });

    const subjectText = subjectLabels[formData.subject] || formData.subject;

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Web Sitesi] ${subjectText} - ${formData.name.trim()}`,
          _template: 'table',
          _honey: formData.website,
          'Ad Soyad': formData.name.trim(),
          'E-posta': formData.email.trim(),
          Telefon: formData.phone.trim() || 'Belirtilmedi',
          Konu: subjectText,
          Mesaj: formData.message.trim(),
          email: formData.email.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === 'false' || data.success === false) {
        const msg = String(data.message || '');
        if (msg.toLowerCase().includes('activation')) {
          setFormState({
            status: 'success',
            message:
              'İlk gönderim için av.gulbahargedikoglu@gmail.com adresine bir onay bağlantısı gönderildi. E-postadaki "Activate Form" butonuna tıkladıktan sonra tüm mesajlar doğrudan iletilecektir.',
          });
          return;
        }

        setFormState({
          status: 'error',
          message: msg || 'Mesaj gönderilirken bir hata oluştu. Lütfen tekrar deneyiniz.',
        });
        return;
      }

      setFormState({
        status: 'success',
        message: 'Mesajınız başarıyla iletildi. En kısa sürede size dönüş yapılacaktır.',
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        kvkkConsent: false,
        website: '',
      });
    } catch {
      setFormState({
        status: 'error',
        message: 'Bağlantı hatası oluştu. Lütfen internet bağlantınızı kontrol edip tekrar deneyiniz.',
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 md:p-8 border border-charcoal/10">
      {/* Honeypot field for spam protection */}
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={handleChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-charcoal/80 mb-2">
            Ad Soyad <span className="text-gold-dark">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-charcoal/15 bg-ivory/30 focus:bg-white focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-colors text-charcoal"
            placeholder="Adınız ve soyadınız"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal/80 mb-2">
            E-posta <span className="text-gold-dark">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-charcoal/15 bg-ivory/30 focus:bg-white focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-colors text-charcoal"
            placeholder="E-posta adresiniz"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-charcoal/80 mb-2">
            Telefon
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-charcoal/15 bg-ivory/30 focus:bg-white focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-colors text-charcoal"
            placeholder="Telefon numaranız"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-charcoal/80 mb-2">
            Konu <span className="text-gold-dark">*</span>
          </label>
          <select
            id="subject"
            name="subject"
            required
            value={formData.subject}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-charcoal/15 bg-ivory/30 focus:bg-white focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-colors text-charcoal"
          >
            <option value="">Konu seçiniz</option>
            <option value="miras-ozel-arastirma">
              Danışmanlık ve Miras Hukuku Özel Araştırma Randevusu
            </option>
            <option value="avukatlik">Avukatlık Hizmeti</option>
            <option value="arabuluculuk">Arabuluculuk</option>
            <option value="uzlastirma">Uzlaştırma</option>
            <option value="bilirkisilik">Bilirkişilik</option>
            <option value="diger">Diğer</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-charcoal/80 mb-2">
          Mesajınız <span className="text-gold-dark">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-charcoal/15 bg-ivory/30 focus:bg-white focus:border-gold focus:ring-1 focus:ring-gold/30 outline-none transition-colors text-charcoal resize-y"
          placeholder="Randevu talebinizi veya mesajınızı yazınız..."
        />
      </div>

      <div className="bg-ivory border border-gold/30 p-4">
        <p className="text-xs text-charcoal/70 leading-relaxed">
          <strong className="text-forest-dark">Önemli Bilgilendirme:</strong> Lütfen bu form
          aracılığıyla hassas kişisel verilerinizi, dava dosya numaralarınızı veya gizli hukuki
          belgelerinizi paylaşmayınız. Detaylı hukuki değerlendirme için randevu talep ediniz.
        </p>
      </div>

      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="kvkkConsent"
          name="kvkkConsent"
          checked={formData.kvkkConsent}
          onChange={handleChange}
          className="mt-1 w-4 h-4 accent-forest cursor-pointer"
        />
        <label htmlFor="kvkkConsent" className="text-xs text-charcoal/70 leading-relaxed cursor-pointer">
          <span className="text-gold-dark">*</span>{' '}
          <Link href="/kvkk" className="underline hover:text-gold-dark transition-colors">
            KVKK Aydınlatma Metni
          </Link>
          &apos;ni okudum ve iletişim talebimin değerlendirilmesi amacıyla kişisel verilerimin
          işlenmesine onay veriyorum.
        </label>
      </div>

      <button
        type="submit"
        disabled={formState.status === 'loading'}
        className="btn-dark w-full md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {formState.status === 'loading' ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Gönderiliyor...
          </>
        ) : (
          <>
            <Send className="w-4 h-4 mr-2" />
            Randevu / Mesaj Gönder
          </>
        )}
      </button>

      {formState.status === 'success' && (
        <div className="flex items-center gap-2 text-forest-dark bg-ivory p-4 border border-gold/40">
          <CheckCircle className="w-5 h-5 text-forest flex-shrink-0" />
          <p className="text-sm">{formState.message}</p>
        </div>
      )}

      {formState.status === 'error' && (
        <div className="flex items-center gap-2 text-red-800 bg-red-50 p-4 border border-red-200">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm">{formState.message}</p>
        </div>
      )}
    </form>
  );
}
