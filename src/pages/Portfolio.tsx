import React from 'react';
import { SubpageHero } from '../components/SubpageHero';
import { GalleryGrid } from '../components/GalleryGrid';
import { CTASection } from '../components/CTASection';
import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { usePageSEO } from '../utils/seo';

export const Portfolio: React.FC = () => {
  usePageSEO({
    title: 'Portfolio & Inspirasi Dekorasi Jendela | Kayla Gordyn Magelang',
    description:
      'Jelajahi galeri inspirasi gordyn minimalis, blackout, vitrase, roller blind, dan dekorasi dinding untuk hunian serta ruang kerja di Magelang.',
    path: '/portfolio',
  });

  return (
    <>
      <SubpageHero
        lines={['INSPIRASI', 'DEKORASI']}
        image="/images/sage-curtains-living.jpg"
        imageAlt="Inspirasi ruang tamu dengan gordyn custom hijau sage dan vitrase krem lembut"
      />

      <section className="m-projects-section" style={{ paddingTop: '40px' }}>
        <div className="m-container">
          <GalleryGrid showFilter={true} />
        </div>
      </section>

      <CTASection
        eyebrow="KONSULTASI GAYA RUANG"
        headingNodes={
          <>
            TEMUKAN <strong>KOMBINASI KAIN</strong> DAN WARNA YANG SELARAS UNTUK{' '}
            <strong>JENDELA ANDA</strong>
          </>
        }
        subtitle="Kirimkan foto ruangan atau ukuran jendela Anda melalui WhatsApp untuk mendiskusikan bahan blackout, semi blackout, vitrase, maupun blinds yang paling tepat."
        ctaLabel="KONSULTASI VIA WHATSAPP"
        whatsappMessage={WHATSAPP_TEMPLATES.customCurtains}
      />
    </>
  );
};
