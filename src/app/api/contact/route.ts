import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const subjectLabels: Record<string, string> = {
  'miras-ozel-arastirma': 'Danışmanlık ve Miras Hukuku Özel Araştırma Randevusu',
  avukatlik: 'Avukatlık Hizmeti',
  arabuluculuk: 'Arabuluculuk',
  uzlastirma: 'Uzlaştırma',
  bilirkisilik: 'Bilirkişilik',
  diger: 'Diğer',
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, kvkkConsent, website } = body;

    // Honeypot spam check
    if (website) {
      return NextResponse.json({ message: 'Mesajınız alındı.' }, { status: 200 });
    }

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Lütfen tüm zorunlu alanları doldurunuz.' },
        { status: 400 }
      );
    }

    if (!kvkkConsent) {
      return NextResponse.json(
        { error: 'Lütfen KVKK aydınlatma metnini onaylayınız.' },
        { status: 400 }
      );
    }

    const recipientEmail =
      process.env.CONTACT_RECIPIENT_EMAIL || 'av.gulbahargedikoglu@gmail.com';
    const smtpUser = process.env.SMTP_USER || recipientEmail;
    const smtpPass = process.env.SMTP_PASS;

    if (!smtpPass) {
      return NextResponse.json(
        {
          error:
            'E-posta gönderim servisi henüz yapılandırılmadı (.env.local dosyasında SMTP_PASS tanımlanmalıdır).',
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subjectText = subjectLabels[subject] || subject;

    await transporter.sendMail({
      from: `"Web İletişim Formu" <${smtpUser}>`,
      to: recipientEmail,
      replyTo: email.trim(),
      subject: `[Web Sitesi] ${subjectText} - ${name.trim()}`,
      text: [
        `Ad Soyad: ${name.trim()}`,
        `E-posta: ${email.trim()}`,
        `Telefon: ${phone?.trim() || 'Belirtilmedi'}`,
        `Konu: ${subjectText}`,
        '',
        'Mesaj:',
        message.trim(),
      ].join('\n'),
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; color: #242824; border: 1px solid #e5e0d5; padding: 24px;">
          <h2 style="color: #173D32; border-bottom: 1px solid #C2A878; padding-bottom: 12px; margin-top: 0;">
            Yeni İletişim / Randevu Talebi
          </h2>
          <p><strong>Ad Soyad:</strong> ${escapeHtml(name.trim())}</p>
          <p><strong>E-posta:</strong> ${escapeHtml(email.trim())}</p>
          <p><strong>Telefon:</strong> ${escapeHtml(phone?.trim() || 'Belirtilmedi')}</p>
          <p><strong>Konu:</strong> ${escapeHtml(subjectText)}</p>
          <div style="margin-top: 16px; padding: 16px; background: #F7F5EF; border-left: 3px solid #C2A878;">
            <strong>Mesaj:</strong><br/>
            <p style="white-space: pre-wrap; margin-bottom: 0;">${escapeHtml(message.trim())}</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json(
      { message: 'Mesajınız başarıyla iletildi. En kısa sürede size dönüş yapılacaktır.' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Mesaj gönderilirken bir sunucu hatası oluştu. Lütfen tekrar deneyiniz.' },
      { status: 500 }
    );
  }
}
