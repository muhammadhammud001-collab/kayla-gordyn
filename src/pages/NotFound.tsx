import React from 'react';
import { ManorPrimaryButton } from '../components/WhatsAppButton';
import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { usePageSEO } from '../utils/seo';

export const NotFound: React.FC = () => {
  usePageSEO({
    title: 'Halaman Tidak Ditemukan | Kayla Gordyn Magelang',
    description:
      'Kembali ke beranda Kayla Gordyn Magelang untuk menjelajahi koleksi gordyn custom, blinds, vitrase, dan dekorasi interior.',
    path: '/404',
  });

  return (
    <section
      style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBlock: '80px',
        textAlign: 'center',
      }}
    >
      <div className="m-container">
        <span className="m-eyebrow">404 • HALAMAN TIDAK DITEMUKAN</span>
        <h1 className="m-h1-giant" style={{ fontSize: 'clamp(54px, 9vw, 124px)', marginBottom: '18px' }}>
          HALAMAN TIDAK TERSEDIA
        </h1>
        <p className="m-body-lg" style={{ maxWidth: '540px', marginInline: 'auto', marginBottom: '30px' }}>
          Tautan yang Anda buka mungkin telah berubah. Silakan kembali ke halaman utama atau hubungi
          Kayla Gordyn melalui WhatsApp.
        </p>
        <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center' }}>
          <ManorPrimaryButton label="KEMBALI KE HOME" to="/" />
          <ManorPrimaryButton
            label="CHAT WHATSAPP"
            whatsappMessage={WHATSAPP_TEMPLATES.general}
          />
        </div>
      </div>
    </section>
  );
};
