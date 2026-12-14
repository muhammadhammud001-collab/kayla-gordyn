import React from 'react';
import { siteConfig } from '../data/siteConfig';
import { SubpageHero } from '../components/SubpageHero';
import {
  HeritageMetricsSection,
  ReviewMarqueeSection,
} from '../components/SectionHeading';
import { CTASection } from '../components/CTASection';
import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { usePageSEO } from '../utils/seo';

const CRAFTSMANSHIP_PILLARS = [
  {
    title: 'Pemilihan Material',
    role: 'Blackout, Semi Blackout & Vitrase',
    image: '/images/fabric-texture-swatches.jpg',
    alt: 'Kumpulan sampel warna dan ketebalan kain gordyn pilihan',
  },
  {
    title: 'Ketelitian Jahitan',
    role: 'Lipatan Rapi & Proporsi Presisi',
    image: '/images/drapery-stitching-closeup.jpg',
    alt: 'Detail tenunan kain gorden tebal dan kelim jahitan rapi',
  },
  {
    title: 'Solusi Ruang Modern',
    role: 'Roller, Vertical & Horizontal Blinds',
    image: '/images/office-roller-blinds.jpg',
    alt: 'Penerapan roller blind modern pada jendela ruang kerja',
  },
  {
    title: 'Survei & Instalasi',
    role: 'Pengukuran & Pemasangan Rapi*',
    image: '/images/curtain-rails-accessories.jpg',
    alt: 'Detail pemasangan rolet gorden, ring smokring, dan tali tassel',
  },
];

export const About: React.FC = () => {
  usePageSEO({
    title: 'Tentang Kayla Gordyn Magelang | Solusi Gordyn & Dekorasi Jendela',
    description:
      'Kenali Kayla Gordyn (Gordyn Magelang) di Mertoyudan, penyedia gordyn custom, vitrase, blinds, wallpaper, dan wallfoam yang mengutamakan kerapian serta kenyamanan.',
    path: '/about',
  });

  return (
    <>
      {/* 1. PINNED 3-LINE SUBPAGE HERO WITH FLYING PHOTO */}
      <SubpageHero
        lines={['HADIRKAN', 'NYAMAN DI', 'SETIAP RUANG']}
        image="/images/drapery-stitching-closeup.jpg"
        imageAlt="Detail lipatan dan tekstur kain gordyn Kayla Gordyn Magelang"
      />

      {/* 2. SAGE HERITAGE / REPUTATION METRICS */}
      <HeritageMetricsSection title="DEDIKASI & REPUTASI" />

      {/* 3. WHO WE ARE — 3-COLUMN 5-IMAGE ASYMMETRIC COLLAGE */}
      <section className="m-who-section">
        <div className="m-container">
          <div style={{ maxWidth: '880px' }} className="reveal">
            <span className="m-eyebrow">WHO WE ARE</span>
            <h2 className="m-h2-mixed">
              MENGHADIRKAN <strong>KERAPIAN</strong> DAN PILIHAN MATERIAL{' '}
              <strong>TERBAIK</strong> UNTUK RUANG ANDA
            </h2>
          </div>

          <div className="m-who-collage reveal">
            {/* Column 1: 2 Staggered Images */}
            <div className="m-who-pair">
              <div className="m-who-img-sm m-who-stagger-down">
                <img
                  src="/images/fabric-texture-swatches.jpg"
                  alt="Pilihan tekstur kain gordyn hangat"
                  loading="lazy"
                />
              </div>
              <div className="m-who-img-lg">
                <img
                  src="/images/beige-blackout-bedroom.jpg"
                  alt="Gordyn blackout kamar tidur minimalis"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 2: Description Paragraph + Small Portrait Image */}
            <div>
              <p className="m-body-sm" style={{ marginBottom: '14px' }}>
                <strong>{siteConfig.brandName}</strong> ({siteConfig.businessName}) bergerak dalam
                penyediaan gordyn custom maupun siap pakai, vitrase, window blinds, wallpaper,
                wallfoam, serta layanan pengukuran dan pemasangan di Mertoyudan, Kabupaten Magelang.
              </p>
              <p className="m-body-sm">
                Kami mengutamakan pendekatan konsultasi yang ramah, pemilihan ketebalan bahan yang
                jujur sesuai kebutuhan cahaya ruang, serta perhatian penuh pada kerapian hasil
                akhir—baik untuk hunian keluarga maupun ruang usaha.
              </p>
              <div className="m-who-img-sm" style={{ marginTop: '36px' }}>
                <img
                  src="/images/curtain-rails-accessories.jpg"
                  alt="Detail rolet dan aksesori pemasangan gorden"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Column 3: 2 Staggered Images + Bottom-Right Editorial Quote */}
            <div className="m-who-pair">
              <div className="m-who-img-lg m-who-stagger-mid">
                <img
                  src="/images/white-vitrase-sheer.jpg"
                  alt="Tirai vitrase putih lembut menyaring sinar pagi"
                  loading="lazy"
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="m-who-img-sm">
                  <img
                    src="/images/wallpaper-interior-warm.jpg"
                    alt="Dekorasi wallpaper motif lembut bernuansa hangat"
                    loading="lazy"
                  />
                </div>
                <p
                  style={{
                    fontSize: '13.5px',
                    lineHeight: 1.5,
                    color: 'var(--ink-secondary)',
                  }}
                >
                  Kualitas bahan, kenyamanan ruang, kepraktisan perawatan, dan ketelitian detail di
                  setiap jendela.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-COLUMN PORTRAIT PILLARS SHOWCASE (Grayscale-to-Color Hover Animation) */}
      <section style={{ paddingBottom: 'var(--section-gap)', backgroundColor: 'var(--bg-base)' }}>
        <div className="m-container">
          <div style={{ maxWidth: '640px', marginBottom: '40px' }} className="reveal">
            <span className="m-eyebrow">PRINSIP PENGERJAAN</span>
            <p className="m-body-lg">
              Empat fokus utama yang selalu kami jaga agar setiap tirai, blinds, dan pelapis dinding
              tampil proporsional serta nyaman digunakan dalam jangka panjang.
            </p>
          </div>

          <div className="m-pillars-grid reveal">
            {CRAFTSMANSHIP_PILLARS.map((pillar) => (
              <article key={pillar.title} className="m-pillar-card">
                <div className="m-pillar-card__media">
                  <img src={pillar.image} alt={pillar.alt} loading="lazy" />
                </div>
                <h3 className="m-pillar-card__title">{pillar.title}</h3>
                <p className="m-pillar-card__sub">{pillar.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DESIGN PHILOSOPHY FLOATING COLLAGE (#EDE8DC) */}
      <CTASection
        eyebrow="PENDEKATAN KAMI"
        headingNodes={
          <>
            MENJADIKAN <strong>SETIAP JENDELA</strong> SEBAGAI BINGKAI{' '}
            <strong>KENYAMANAN</strong> RUMAH ANDA
          </>
        }
        subtitle="Kunjungi toko Kayla Gordyn di Pertigaan Jl. Citran, Mertoyudan atau diskusikan kebutuhan bahan dan ukuran jendela secara praktis melalui WhatsApp."
        ctaLabel="HUBUNGI VIA WHATSAPP"
        whatsappMessage={WHATSAPP_TEMPLATES.general}
      />

      {/* 6. CUSTOMER REVIEW THEMES MARQUEE */}
      <ReviewMarqueeSection />
    </>
  );
};
