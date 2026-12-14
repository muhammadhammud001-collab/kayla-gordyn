import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { serviceCatalogSections } from '../data/services';
import { blogArticles } from '../data/articles';
import { siteConfig } from '../data/siteConfig';
import { GalleryGrid } from '../components/GalleryGrid';
import { CTASection } from '../components/CTASection';
import {
  HeritageMetricsSection,
  ReviewMarqueeSection,
} from '../components/SectionHeading';
import {
  ManorPrimaryButton,
  ManorSecondaryLink,
} from '../components/WhatsAppButton';
import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { useSectionScrollProgress, useWindowScrollY } from '../utils/useReveal';
import { usePageSEO } from '../utils/seo';

function computeHeroCardPeel(
  scrollY: number,
  baseRot: number,
  startY: number,
  endY: number,
  targetX: number,
  rotDelta: number
): React.CSSProperties {
  if (scrollY <= startY) {
    return {
      transform: `translate3d(0%, 0%, 0) rotate(${baseRot}deg)`,
      opacity: 1,
    };
  }
  if (scrollY >= endY) {
    return {
      transform: `translate3d(${targetX}%, -175%, 0) rotate(${baseRot + rotDelta}deg)`,
      opacity: 0,
      pointerEvents: 'none',
    };
  }
  const raw = (scrollY - startY) / (endY - startY);
  const eased = raw * raw;
  const x = eased * targetX;
  const y = -eased * 175;
  const rot = baseRot + eased * rotDelta;
  return {
    transform: `translate3d(${x}%, ${y}%, 0) rotate(${rot}deg)`,
    opacity: Math.max(0, 1 - eased * 1.05),
  };
}

export const Home: React.FC = () => {
  const scrollY = useWindowScrollY();
  const parallaxRef = useRef<HTMLElement | null>(null);
  const parallaxProgress = useSectionScrollProgress(parallaxRef, 'enter-exit');

  usePageSEO({
    title: 'Kayla Gordyn Magelang | Gordyn Custom, Blinds & Dekorasi Interior',
    description:
      'Temukan gordyn custom, vitrase, blinds, wallpaper, dan solusi dekorasi jendela di Magelang. Konsultasikan kebutuhan interior Anda bersama Kayla Gordyn.',
    path: '/',
  });

  // Scroll-scrubbed giant Italiana marquee (0% -> -35% across y = 0..700)
  const marqueePercent = -Math.min(35, (scrollY / 700) * 35);
  const parallaxY = (0.5 - parallaxProgress) * -90;

  return (
    <>
      {/* 1. HOME HERO: Scroll-Scrubbed Giant Italiana Marquee + 4-Card Peel Stack */}
      <section className="m-home-hero">
        <div className="m-home-hero__stage">
          <div className="m-home-hero__marquee-wrap">
            <div
              className="m-home-hero__marquee-track"
              style={{ transform: `translate3d(${marqueePercent}%, 0, 0)` }}
            >
              <h1 className="m-home-hero__marquee-title">
                BINGKAI CAHAYA HADIRKAN NYAMAN &nbsp; BINGKAI CAHAYA HADIRKAN NYAMAN
              </h1>
            </div>
          </div>

          <div className="m-hero-stack">
            {/* Back-to-front paint order: Card 4 -> Card 3 -> Card 2 -> Card 1 */}
            <div
              className="m-hero-stack__card"
              style={computeHeroCardPeel(scrollY, -5, 125, 240, 88, 52)}
            >
              <img
                src="/images/wallpaper-interior-warm.jpg"
                alt="Inspirasi ruang makan hangat dengan wallpaper motif lembut dan gordyn senada"
              />
            </div>

            <div
              className="m-hero-stack__card"
              style={computeHeroCardPeel(scrollY, 5, 155, 280, 108, 76)}
            >
              <img
                src="/images/office-roller-blinds.jpg"
                alt="Inspirasi ruang kerja minimalis modern dengan roller blind natural"
              />
            </div>

            <div
              className="m-hero-stack__card"
              style={computeHeroCardPeel(scrollY, -5, 140, 260, 74, 48)}
            >
              <img
                src="/images/beige-blackout-bedroom.jpg"
                alt="Inspirasi kamar tidur tenang dengan gordyn blackout warna beige taupe"
              />
            </div>

            <div
              className="m-hero-stack__card"
              style={computeHeroCardPeel(scrollY, 0, 175, 305, 62, 38)}
            >
              <img
                src="/images/hero-living-curtains.jpg"
                alt="Ruang tamu modern hangat dengan kombinasi gordyn double layer dan vitrase putih"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="m-home-hero__copy">
          <p className="m-body-lg">
            Filosofi kami sederhana — memadukan pilihan material berkualitas dan kerapian jahitan
            untuk menghadirkan gordyn custom, vitrase, blinds, serta dekorasi dinding yang nyaman di setiap ruang.
          </p>

          <ManorPrimaryButton
            label="KONSULTASI VIA WHATSAPP"
            whatsappMessage={WHATSAPP_TEMPLATES.hero}
            id="hero-whatsapp-cta"
          />
        </div>
      </section>

      {/* 2. FULL-BLEED ARCHITECTURAL PARALLAX BAND */}
      <section
        ref={parallaxRef}
        className="m-parallax-band"
        aria-label="Showcase interior dekorasi dinding dan tirai Kayla Gordyn"
      >
        <img
          src="/images/wallfoam-panel-styling.jpg"
          alt="Ruang keluarga modern dengan kombinasi panel dinding dekoratif dan tirai jendela tinggi"
          className="m-parallax-band__img"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
          loading="lazy"
        />
      </section>

      {/* 3. SAGE HERITAGE / VERIFIED REPUTATION METRICS */}
      <HeritageMetricsSection title="KEPERCAYAAN PELANGGAN" />

      {/* 4. SIGNATURE INSPIRATION SHOWCASE (Sticky Stacking Cards) */}
      <section className="m-projects-section">
        <div className="m-container">
          <div className="m-projects-header reveal">
            <div className="m-projects-header__left">
              <span className="m-eyebrow">INSPIRASI DEKORASI • MAGELANG</span>
              <h2 className="m-h2-mixed">
                MEMBINGKAI <strong>CAHAYA ALAMI</strong> MENJADI RUANG YANG PENUH{' '}
                <strong>KENYAMANAN</strong>
              </h2>
            </div>

            <ManorSecondaryLink label="LIHAT PORTFOLIO" to="/portfolio" id="home-view-portfolio" />
          </div>

          <GalleryGrid limit={4} showFilter={false} />
        </div>
      </section>

      {/* 5. INTERACTIVE EXPANDING SERVICE ROWS */}
      <section className="m-home-services">
        <div className="m-container">
          <div className="m-home-services__intro reveal">
            <span className="m-eyebrow" style={{ marginBottom: 0 }}>
              LAYANAN KAYLA GORDYN
            </span>
            <h2 className="m-h2-mixed">
              RAGAM <strong>SOLUSI INTERIOR</strong> UNTUK MEMPERCANTIK{' '}
              <strong>JENDELA ANDA</strong>
            </h2>
            <p className="m-body-lg">
              Mulai dari gordyn custom, vitrase lembut, window blinds praktis, hingga pelapis
              dinding serta layanan survei ukur dan pemasangan*.
            </p>
            <ManorSecondaryLink label="LIHAT SEMUA LAYANAN" to="/services" id="home-view-services" />
          </div>

          <div className="m-service-rows reveal">
            {serviceCatalogSections.map((service) => (
              <Link
                key={service.id}
                to={`/services#${service.id}`}
                className="m-service-row"
              >
                <div className="m-service-row__left">
                  <span className="m-service-row__arrow" aria-hidden="true">
                    <ArrowRight size={32} strokeWidth={1.5} />
                  </span>
                  <h3 className="m-service-row__title">{service.title}</h3>
                </div>

                <div className="m-service-row__right">
                  <div className="m-service-row__thumb" aria-hidden="true">
                    <img src={service.image} alt="" loading="lazy" />
                  </div>
                  <p className="m-service-row__desc">{service.description}</p>
                </div>
              </Link>
            ))}
          </div>

          <p
            className="m-body-sm"
            style={{ marginTop: '18px', opacity: 0.82 }}
          >
            {siteConfig.surveyDisclaimer}
          </p>
        </div>
      </section>

      {/* 6. DESIGN PHILOSOPHY FLOATING 4-IMAGE COLLAGE (#EDE8DC) */}
      <CTASection
        eyebrow="FILOSOFI LAYANAN"
        headingNodes={
          <>
            DETAIL <strong>KECIL</strong> YANG MENGUBAH SUASANA{' '}
            <strong>SETIAP RUANG</strong> LEBIH NYAMAN
          </>
        }
        subtitle="Dari konsultasi bahan, pengukuran jendela, persiapan jahitan custom, hingga pemasangan rapi—kami membantu mewujudkan dekorasi jendela yang sesuai dengan karakter ruang Anda."
        ctaLabel="MULAI KONSULTASI"
        whatsappMessage={WHATSAPP_TEMPLATES.general}
      />

      {/* 7. CUSTOMER REVIEW THEMES HORIZONTAL MARQUEE */}
      <ReviewMarqueeSection />

      {/* 8. INSPIRATION & IDEAS (2-COLUMN BLOG SHOWCASE) */}
      <section className="m-home-blog">
        <div className="m-container">
          <div className="m-home-blog__head reveal">
            <div style={{ maxWidth: '780px' }}>
              <span className="m-eyebrow">CATATAN &amp; INSPIRASI</span>
              <h2 className="m-h2-mixed">
                MENJELAJAHI <strong>SENI, WARNA</strong> DAN <strong>KENYAMANAN</strong> DEKORASI
                JENDELA
              </h2>
            </div>

            <ManorSecondaryLink label="SEMUA ARTIKEL" to="/blog" />
          </div>

          <div className="m-blog-two-col">
            {blogArticles.slice(0, 2).map((post) => (
              <article key={post.slug} className="m-post-card reveal">
                <Link to={`/blog/${post.slug}`} className="m-post-card__media">
                  <img src={post.heroImage} alt={post.heroImageAlt} loading="lazy" />
                </Link>
                <Link to={`/blog/${post.slug}`}>
                  <h3 className="m-post-card__title">{post.title}</h3>
                </Link>
                <div>
                  <ManorSecondaryLink label="BACA ARTIKEL" to={`/blog/${post.slug}`} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
