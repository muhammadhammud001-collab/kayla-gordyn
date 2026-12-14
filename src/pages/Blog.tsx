import React from 'react';
import { Link } from 'react-router-dom';
import { blogArticles } from '../data/articles';
import { SubpageHero } from '../components/SubpageHero';
import { ManorPrimaryButton, ManorSecondaryLink } from '../components/WhatsAppButton';
import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { usePageSEO } from '../utils/seo';

export const Blog: React.FC = () => {
  usePageSEO({
    title: 'Interior Notes & Panduan Memilih Gorden | Kayla Gordyn Magelang',
    description:
      'Baca tips memilih gordyn rumah minimalis, perbedaan bahan blackout, semi blackout, dan vitrase, serta cara menyelaraskan warna gorden dengan interior.',
    path: '/blog',
  });

  const leftPosts = [blogArticles[0], blogArticles[2]].filter(Boolean);
  const rightPosts = [blogArticles[1]].filter(Boolean);

  return (
    <>
      {/* 1. PINNED SUBPAGE HERO WITH FLYING PHOTO */}
      <SubpageHero
        lines={['CATATAN &', 'INSPIRASI']}
        image="/images/fabric-texture-swatches.jpg"
        imageAlt="Sampel tekstur kain gorden bernuansa hangat untuk inspirasi interior"
      />

      {/* 2. MANOR 2-COLUMN STAGGERED MASONRY BLOG GRID */}
      <section style={{ paddingTop: '24px', backgroundColor: 'var(--bg-base)' }}>
        <div className="m-container">
          <div className="m-blog-masonry">
            {/* Left Column: Mixed-Typeface Editorial Quote + Stacked Post Cards */}
            <div className="m-blog-col">
              <div className="m-blog-quote-box reveal">
                <span className="m-eyebrow">INTERIOR NOTES &amp; INSPIRATION</span>
                <h2 className="m-h2-mixed" style={{ marginBottom: '16px' }}>
                  IDE SEDERHANA UNTUK <strong>HUNIAN</strong> YANG LEBIH{' '}
                  <strong>NYAMAN</strong>
                </h2>
                <p className="m-body-lg">
                  Panduan praktis memilih jenis kain, tingkat ketebalan cahaya, serta paduan warna
                  gorden agar selaras dengan karakter ruangan Anda.
                </p>
              </div>

              {leftPosts.map((article) => (
                <article key={article.slug} className="m-post-card reveal">
                  <Link to={`/blog/${article.slug}`} className="m-post-card__media">
                    <img src={article.heroImage} alt={article.heroImageAlt} loading="lazy" />
                  </Link>
                  <span className="m-eyebrow" style={{ marginBottom: '-8px', color: 'var(--accent-tan)' }}>
                    {article.category} • {article.readingTime}
                  </span>
                  <Link to={`/blog/${article.slug}`}>
                    <h3 className="m-post-card__title">{article.title}</h3>
                  </Link>
                  <p className="m-body-sm">{article.excerpt}</p>
                  <div>
                    <ManorSecondaryLink
                      label="READ ARTICLE"
                      to={`/blog/${article.slug}`}
                      id={`read-article-${article.slug}`}
                    />
                  </div>
                </article>
              ))}
            </div>

            {/* Right Column: Starts Higher (Staggered Masonry) + Consultation Card */}
            <div className="m-blog-col">
              {rightPosts.map((article) => (
                <article key={article.slug} className="m-post-card reveal">
                  <Link to={`/blog/${article.slug}`} className="m-post-card__media">
                    <img src={article.heroImage} alt={article.heroImageAlt} loading="lazy" />
                  </Link>
                  <span className="m-eyebrow" style={{ marginBottom: '-8px', color: 'var(--accent-tan)' }}>
                    {article.category} • {article.readingTime}
                  </span>
                  <Link to={`/blog/${article.slug}`}>
                    <h3 className="m-post-card__title">{article.title}</h3>
                  </Link>
                  <p className="m-body-sm">{article.excerpt}</p>
                  <div>
                    <ManorSecondaryLink
                      label="READ ARTICLE"
                      to={`/blog/${article.slug}`}
                      id={`read-article-${article.slug}`}
                    />
                  </div>
                </article>
              ))}

              {/* Architectural Consultation Callout Card */}
              <div
                className="reveal"
                style={{
                  backgroundColor: 'var(--bg-sand)',
                  padding: 'clamp(28px, 4vw, 44px)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '18px',
                }}
              >
                <span className="m-eyebrow" style={{ marginBottom: 0 }}>
                  KONSULTASI PEMILIHAN BAHAN
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(26px, 2.8vw, 36px)',
                    lineHeight: 1.2,
                    textTransform: 'uppercase',
                    color: 'var(--ink-primary)',
                  }}
                >
                  MASIH RAGU MEMILIH <strong className="m-accent-word">WARNA</strong> ATAU{' '}
                  <strong className="m-accent-word">KETEBALAN KAIN</strong>?
                </h3>
                <p className="m-body-sm">
                  Diskusikan arah cahaya matahari dan warna cat dinding ruangan Anda bersama Kayla
                  Gordyn untuk mendapatkan rekomendasi gordyn, vitrase, atau blinds yang sesuai.
                </p>
                <div>
                  <ManorPrimaryButton
                    label="TANYA VIA WHATSAPP"
                    whatsappMessage={WHATSAPP_TEMPLATES.general}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
