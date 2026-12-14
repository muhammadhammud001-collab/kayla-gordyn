import React from 'react';
import { HeartHandshake, Layers, Scissors, Sparkles, Star, Tag } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { customerReviewThemes } from '../data/reviews';

/**
 * 1:1 Recreation of Manor Interiors' `#637E76` `success-section` ("DESIGN HERITAGE"),
 * populated strictly with verified Kayla Gordyn business facts.
 */
export const HeritageMetricsSection: React.FC<{ title?: string }> = ({
  title = 'KEPERCAYAAN PELANGGAN',
}) => {
  return (
    <section className="m-heritage-section">
      <div className="m-container">
        <h2 className="m-heritage__title reveal">{title}</h2>

        <div className="m-heritage__subbar reveal">
          <span>Mertoyudan, Kabupaten Magelang</span>
          <span>
            Dedikasi pada kualitas bahan, kerapian jahitan, dan kenyamanan setiap ruangan
          </span>
        </div>

        <div className="m-heritage__metrics reveal">
          <div className="m-metric">
            <span className="m-metric__number">
              {siteConfig.reputation.googleRating}
              <span className="m-metric__accent">/5</span>
            </span>
            <span className="m-metric__label">Rating Google Maps</span>
          </div>

          <div className="m-metric">
            <span className="m-metric__number">
              {siteConfig.reputation.reviewCount}
              <span className="m-metric__accent">+</span>
            </span>
            <span className="m-metric__label">Ulasan Pelanggan</span>
          </div>

          <div className="m-metric">
            <span className="m-metric__number">
              6<span className="m-metric__accent">+</span>
            </span>
            <span className="m-metric__label">Kategori Produk &amp; Jasa</span>
          </div>

          <div className="m-metric">
            <span className="m-metric__number">
              {siteConfig.serviceAreas.length}
              <span className="m-metric__accent">+</span>
            </span>
            <span className="m-metric__label">Area Layanan Magelang</span>
          </div>
        </div>
      </div>
    </section>
  );
};

function getThemeIcon(id: string) {
  const props = { size: 22, strokeWidth: 1.7, 'aria-hidden': true as const };
  switch (id) {
    case 'thick-fabric':
      return <Layers {...props} />;
    case 'neat-stitching':
      return <Scissors {...props} />;
    case 'friendly-price':
      return <Tag {...props} />;
    case 'warm-service':
      return <HeartHandshake {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}

/**
 * 1:1 Recreation of Manor Interiors' `.testimonial` horizontal marquee section,
 * displaying honest Google Maps review themes without fake customer names.
 */
export const ReviewMarqueeSection: React.FC = () => {
  const trackItems = [...customerReviewThemes, ...customerReviewThemes];

  return (
    <section className="m-testimonials">
      <div className="m-container">
        <div className="m-testimonials__head reveal">
          <span className="m-eyebrow">APRESIASI PELANGGAN</span>
          <h2 className="m-h2-mixed">
            KUALITAS <strong>MATERIAL</strong> DAN KERAPIAN YANG DIPERCAYA{' '}
            <strong>PELANGGAN KAMI</strong>
          </h2>
        </div>
      </div>

      <div className="m-marquee-viewport" aria-label="Rangkuman tema ulasan Google Maps">
        <div className="m-marquee-track">
          {trackItems.map((theme, index) => (
            <article key={`${theme.id}-${index}`} className="m-review-card">
              <div>
                <div className="m-review-card__top">
                  <div className="m-review-card__avatar">{getThemeIcon(theme.id)}</div>
                  <div>
                    <h3 className="m-review-card__title">{theme.title}</h3>
                    <p className="m-review-card__role">{theme.tag} • Ulasan Google Maps</p>
                  </div>
                </div>

                <div className="m-review-card__rating">
                  <span className="m-review-card__stars" aria-label="Rating 5 dari 5">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star key={sIdx} size={15} fill="currentColor" strokeWidth={1.5} />
                    ))}
                  </span>
                  <span className="m-review-card__score">
                    {siteConfig.reputation.googleRating}/5 ({siteConfig.reputation.reviewCount})
                  </span>
                </div>

                <p className="m-review-card__quote">{theme.summary}</p>
              </div>

              <p
                style={{
                  fontSize: '12.5px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-tan)',
                  marginTop: '18px',
                }}
              >
                Rangkuman Riset Ulasan Pelanggan
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
