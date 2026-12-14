import React, { useRef } from 'react';
import { ManorPrimaryButton } from './WhatsAppButton';
import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { useSectionScrollProgress } from '../utils/useReveal';

interface CTASectionProps {
  eyebrow?: string;
  headingNodes?: React.ReactNode;
  subtitle?: string;
  ctaLabel?: string;
  whatsappMessage?: string;
}

/**
 * 1:1 Recreation of Manor Interiors' `.design-philosophy` section (#EDE8DC)
 * featuring 4 absolute-positioned portrait photographs that parallax independently on scroll.
 */
export const CTASection: React.FC<CTASectionProps> = ({
  eyebrow = 'FILOSOFI PENATAAN',
  headingNodes,
  subtitle = 'Dari diskusi ukuran hingga pemasangan akhir, proses kami kolaboratif, ramah, dan memperhatikan kerapian jahitan—agar setiap jendela menghadirkan kenyamanan nyata.',
  ctaLabel = 'MULAI KONSULTASI',
  whatsappMessage = WHATSAPP_TEMPLATES.general,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progress = useSectionScrollProgress(sectionRef, 'enter-exit');

  // Independent scroll-linked parallax translations matching Manor IX3 behavior
  const y1 = (0.5 - progress) * 165;
  const y2 = (progress - 0.5) * 95;
  const x3 = -progress * 72;
  const x4 = (progress - 0.3) * 28;
  const y4 = (0.5 - progress) * 58;

  return (
    <section ref={sectionRef} className="m-philosophy">
      {/* 4 Floating Asymmetric Portrait Images */}
      <div
        className="m-philosophy__float m-philosophy__float--1"
        style={{ transform: `translate3d(0, ${y1}px, 0)` }}
        aria-hidden="true"
      >
        <img src="/images/white-vitrase-sheer.jpg" alt="" loading="lazy" />
      </div>

      <div
        className="m-philosophy__float m-philosophy__float--2"
        style={{ transform: `translate3d(0, ${y2}px, 0)` }}
        aria-hidden="true"
      >
        <img src="/images/beige-blackout-bedroom.jpg" alt="" loading="lazy" />
      </div>

      <div
        className="m-philosophy__float m-philosophy__float--3"
        style={{ transform: `translate3d(${x3}px, 0, 0)` }}
        aria-hidden="true"
      >
        <img src="/images/commercial-vertical-blinds.jpg" alt="" loading="lazy" />
      </div>

      <div
        className="m-philosophy__float m-philosophy__float--4"
        style={{ transform: `translate3d(${x4}px, ${y4}px, 0)` }}
        aria-hidden="true"
      >
        <img src="/images/sage-curtains-living.jpg" alt="" loading="lazy" />
      </div>

      {/* Centered Editorial Copy */}
      <div className="m-philosophy__center reveal">
        <span className="m-eyebrow" style={{ marginBottom: 0 }}>
          {eyebrow}
        </span>

        <h2 className="m-h2-mixed">
          {headingNodes ?? (
            <>
              DETAIL <strong>KECIL</strong> YANG MENGUBAH SUASANA{' '}
              <strong>SETIAP RUANG</strong> LEBIH NYAMAN
            </>
          )}
        </h2>

        <p className="m-body-lg">{subtitle}</p>

        <div style={{ paddingTop: '6px' }}>
          <ManorPrimaryButton label={ctaLabel} whatsappMessage={whatsappMessage} />
        </div>
      </div>
    </section>
  );
};
