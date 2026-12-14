import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  serviceCatalogSections,
  serviceFAQs,
  serviceProcessSteps,
} from '../data/services';
import { siteConfig } from '../data/siteConfig';
import { SubpageHero } from '../components/SubpageHero';
import { ManorPrimaryButton } from '../components/WhatsAppButton';
import { CTASection } from '../components/CTASection';
import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { usePageSEO } from '../utils/seo';

export const Services: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(serviceFAQs[0].id);

  usePageSEO({
    title: 'Katalog Produk & Layanan Gordyn, Blinds, Wallpaper | Kayla Gordyn Magelang',
    description:
      'Layanan gordyn custom, vitrase, roller & vertical blind, wallpaper, wallfoam, rel gorden, hingga survei ukur dan pemasangan di Mertoyudan, Magelang.',
    path: '/services',
  });

  return (
    <>
      {/* 1. PINNED SUBPAGE HERO WITH FLYING PHOTO */}
      <SubpageHero
        lines={['LAYANAN', 'KAMI']}
        image="/images/beige-blackout-bedroom.jpg"
        imageAlt="Gordyn blackout custom warna beige taupe yang terpasang rapi di kamar tidur"
      />

      {/* 2. MANOR 50/50 HAIRLINE SERVICE ROWS */}
      <section className="m-services-page-list">
        <div className="m-container">
          <div className="m-services-border-top">
            {serviceCatalogSections.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="m-service-split-row reveal"
              >
                <div className="m-service-split-row__media">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" />
                </div>

                <div className="m-service-split-row__info">
                  <div>
                    <span className="m-eyebrow">{service.categoryLabel}</span>
                    <h2 className="m-service-split-row__title">{service.title}</h2>
                    <p className="m-body-sm" style={{ marginBottom: '14px' }}>
                      {service.description}
                    </p>

                    <ul
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '6px',
                        marginBottom: '14px',
                      }}
                    >
                      {service.benefits.map((b) => (
                        <li
                          key={b}
                          style={{
                            fontSize: '14.5px',
                            color: 'var(--ink-secondary)',
                            paddingLeft: '14px',
                            position: 'relative',
                          }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              position: 'absolute',
                              left: 0,
                              top: '0.62em',
                              width: '6px',
                              height: '1.5px',
                              backgroundColor: 'var(--accent-tan)',
                            }}
                          />
                          {b}
                        </li>
                      ))}
                    </ul>

                    <div className="m-service-tags">
                      {service.variations.map((v) => (
                        <span key={v} className="m-service-tag">
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div style={{ paddingTop: '12px' }}>
                    <ManorPrimaryButton
                      label={service.ctaLabel}
                      whatsappMessage={service.whatsappMessage}
                      fullWidth
                      id={`cta-${service.id}`}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICE APPROACH (4 STAGES) & FAQ */}
      <section
        style={{
          paddingBottom: 'var(--section-gap)',
          backgroundColor: 'var(--bg-base)',
        }}
      >
        <div className="m-container">
          <div style={{ maxWidth: '760px', marginBottom: '48px' }} className="reveal">
            <span className="m-eyebrow">ALUR LAYANAN</span>
            <h2 className="m-h2-mixed">
              EMPAT TAHAP <strong>PENDAMPINGAN</strong> DARI DISKUSI HINGGA{' '}
              <strong>TERPASANG RAPI</strong>
            </h2>
          </div>

          <div
            className="reveal"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '28px',
              paddingBottom: '72px',
            }}
          >
            {serviceProcessSteps.map((step) => (
              <div
                key={step.number}
                style={{
                  paddingTop: '20px',
                  borderTop: '1px solid var(--border-dark-strong)',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '40px',
                    color: 'var(--accent-tan)',
                    lineHeight: 1,
                  }}
                >
                  {step.number}
                </span>
                <p
                  style={{
                    fontSize: '13px',
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    color: 'var(--ink-secondary)',
                    marginTop: '8px',
                  }}
                >
                  {step.title}
                </p>
                <h3
                  style={{
                    fontSize: '24px',
                    fontWeight: 500,
                    color: 'var(--ink-primary)',
                    marginBlock: '6px 8px',
                  }}
                >
                  {step.indonesianTitle}
                </h3>
                <p className="m-body-sm">{step.description}</p>
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div style={{ maxWidth: '760px', marginBottom: '36px' }} className="reveal">
            <span className="m-eyebrow">PERTANYAAN UMUM (FAQ)</span>
            <h2 className="m-h2-mixed">
              INFORMASI SEPUTAR <strong>PEMESANAN</strong> DAN <strong>PEMASANGAN</strong>
            </h2>
          </div>

          <div className="m-faq-list reveal">
            {serviceFAQs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="m-faq-item">
                  <h3>
                    <button
                      type="button"
                      className="m-faq-btn"
                      aria-expanded={isOpen}
                      aria-controls={`panel-${faq.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      id={`btn-${faq.id}`}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={`panel-${faq.id}`} className="m-faq-panel">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="m-body-sm" style={{ marginTop: '20px', opacity: 0.85 }}>
            {siteConfig.surveyDisclaimer}
          </p>
        </div>
      </section>

      {/* 4. DESIGN PHILOSOPHY FLOATING COLLAGE (#EDE8DC) */}
      <CTASection
        eyebrow="KONSULTASI HARGA & UKURAN"
        headingNodes={
          <>
            MARI TEMUKAN <strong>SOLUSI JENDELA</strong> YANG PALING TEPAT UNTUK{' '}
            <strong>RUANG ANDA</strong>
          </>
        }
        subtitle="Diskusikan ukuran jendela, pilihan ketebalan kain, maupun cakupan wilayah survei bersama Kayla Gordyn di Mertoyudan, Magelang."
        ctaLabel="HUBUNGI KAMI UNTUK KONSULTASI HARGA"
        whatsappMessage={WHATSAPP_TEMPLATES.pricing}
      />
    </>
  );
};
