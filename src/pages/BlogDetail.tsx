import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { blogArticles } from '../data/articles';
import { ManorPrimaryButton, ManorSecondaryLink } from '../components/WhatsAppButton';
import { usePageSEO } from '../utils/seo';

export const BlogDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = blogArticles.find((item) => item.slug === slug);

  usePageSEO({
    title: article
      ? `${article.title} | Kayla Gordyn Magelang`
      : 'Artikel Tidak Ditemukan | Kayla Gordyn Magelang',
    description: article
      ? article.excerpt
      : 'Catatan dan panduan seputar gorden serta dekorasi interior dari Kayla Gordyn Magelang.',
    path: article ? `/blog/${article.slug}` : '/blog',
    image: article?.heroImage,
    type: 'article',
  });

  if (!article) {
    return (
      <section style={{ paddingBlock: '120px', textAlign: 'center' }}>
        <div className="m-container">
          <h1 className="m-h2-mixed" style={{ marginBottom: '20px' }}>
            ARTIKEL TIDAK DITEMUKAN
          </h1>
          <ManorPrimaryButton label="KEMBALI KE BLOG" to="/blog" />
        </div>
      </section>
    );
  }

  const otherArticles = blogArticles.filter((item) => item.slug !== article.slug);

  return (
    <>
      <article style={{ paddingTop: 'clamp(44px, 6vw, 80px)', paddingBottom: 'var(--section-gap)' }}>
        <div className="m-container">
          {/* Centered Giant 2-Line Italiana Header matching Manor Post Detail */}
          <h1
            className="m-h1-giant reveal"
            style={{ textAlign: 'center', fontSize: 'clamp(46px, 9.2vw, 132px)' }}
          >
            CATATAN &amp;
            <br />
            INSPIRASI
          </h1>

          {/* Full-Container-Width Main Image */}
          <div className="m-article-hero-img reveal">
            <img src={article.heroImage} alt={article.heroImageAlt} />
          </div>

          {/* Centered / Inset Article Body */}
          <div className="m-article-body reveal">
            <span className="m-eyebrow" style={{ color: 'var(--accent-tan)' }}>
              {article.category} • {article.readingTime}
            </span>
            <h2>{article.title}</h2>

            <p
              style={{
                fontSize: '20px',
                lineHeight: 1.6,
                color: 'var(--ink-primary)',
                paddingBottom: '22px',
                borderBottom: '1px solid var(--border-dark)',
                marginBottom: '28px',
              }}
            >
              {article.leadParagraph}
            </p>

            {article.sections.map((sec) => (
              <section key={sec.heading}>
                <h3>{sec.heading}</h3>
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                {sec.bulletPoints && (
                  <ul>
                    {sec.bulletPoints.map((bp) => (
                      <li key={bp}>{bp}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Key Takeaway & Consultation Box */}
            <aside
              style={{
                marginTop: '40px',
                padding: 'clamp(24px, 3.5vw, 36px)',
                backgroundColor: 'var(--bg-sand)',
                borderLeft: '3px solid var(--accent-tan)',
              }}
            >
              <span className="m-eyebrow">INTISARI PANDUAN</span>
              <p style={{ marginBottom: '20px', color: 'var(--ink-primary)' }}>
                {article.keyTakeaway}
              </p>
              <ManorPrimaryButton
                label="KONSULTASI TOPIK INI VIA WHATSAPP"
                whatsappMessage={article.relatedWhatsAppTopic}
              />
            </aside>
          </div>
        </div>
      </article>

      {/* RELATED POSTS (2-Column Manor Section) */}
      <section style={{ paddingBottom: 'var(--section-gap)' }}>
        <div className="m-container">
          <div className="m-home-blog__head reveal">
            <h2 className="m-h2-mixed">
              ARTIKEL <strong>TERKAIT</strong>
            </h2>
            <ManorSecondaryLink label="LIHAT SEMUA" to="/blog" />
          </div>

          <div className="m-blog-two-col">
            {otherArticles.map((other) => (
              <article key={other.slug} className="m-post-card reveal">
                <Link to={`/blog/${other.slug}`} className="m-post-card__media">
                  <img src={other.heroImage} alt={other.heroImageAlt} loading="lazy" />
                </Link>
                <Link to={`/blog/${other.slug}`}>
                  <h3 className="m-post-card__title">{other.title}</h3>
                </Link>
                <div>
                  <ManorSecondaryLink label="READ ARTICLE" to={`/blog/${other.slug}`} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
