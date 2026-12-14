import React from 'react';
import { Clock, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { SubpageHero } from '../components/SubpageHero';
import { ContactForm } from '../components/ContactForm';
import { ManorSecondaryLink } from '../components/WhatsAppButton';
import { buildWhatsAppUrl, WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { usePageSEO } from '../utils/seo';

export const Contact: React.FC = () => {
  usePageSEO({
    title: 'Hubungi & Lokasi Toko Kayla Gordyn Mertoyudan, Magelang',
    description:
      'Konsultasikan kebutuhan gordyn custom, vitrase, blinds, dan wallpaper di Kayla Gordyn, Pertigaan Jl. Citran, Donorojo, Mertoyudan, Kabupaten Magelang.',
    path: '/contact',
  });

  return (
    <>
      {/* 1. PINNED SUBPAGE HERO WITH FLYING PHOTO */}
      <SubpageHero
        lines={['HUBUNGI', 'KAMI']}
        image="/images/curtain-rails-accessories.jpg"
        imageAlt="Detail pemasangan gorden dan rolet rapi oleh Kayla Gordyn Magelang"
      />

      {/* 2. MANOR 40% (#EDE8DC) / 60% (#637E76) ARCHITECTURAL SPLIT CONTACT CONTAINER */}
      <section className="m-contact-section">
        <div className="m-container">
          <div className="m-contact-box reveal">
            {/* Left 40% Panel (#EDE8DC) */}
            <div className="m-contact-left">
              <div className="m-contact-items">
                {/* Row 1: Chat with us */}
                <div className="m-contact-row">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m-icon-square"
                    aria-label="Chat WhatsApp Kayla Gordyn"
                  >
                    <MessageCircle size={20} strokeWidth={1.7} />
                  </a>
                  <div>
                    <h2 className="m-contact-row__title">Chat via WhatsApp</h2>
                    <p className="m-contact-row__text" style={{ marginBottom: '6px' }}>
                      {siteConfig.contact.onlineConsultationNote}
                    </p>
                    <a
                      href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.general)}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontWeight: 600,
                        color: 'var(--ink-primary)',
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px',
                      }}
                      id="contact-direct-whatsapp-link"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                {/* Row 2: Visit us */}
                <div className="m-contact-row">
                  <a
                    href={siteConfig.contact.googleMapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m-icon-square"
                    aria-label="Lihat lokasi toko di Google Maps"
                  >
                    <MapPin size={20} strokeWidth={1.7} />
                  </a>
                  <div>
                    <h2 className="m-contact-row__title">Kunjungi Toko Kami</h2>
                    <p className="m-contact-row__text" style={{ marginBottom: '10px' }}>
                      {siteConfig.contact.addressFull}
                    </p>
                    <ManorSecondaryLink
                      label="Petunjuk Arah"
                      href={siteConfig.contact.googleMapsQueryUrl}
                      id="google-maps-directions-btn"
                    />
                  </div>
                </div>

                {/* Row 3: Hours & Service Areas */}
                <div className="m-contact-row">
                  <span className="m-icon-square" aria-hidden="true">
                    <Clock size={20} strokeWidth={1.7} />
                  </span>
                  <div>
                    <h2 className="m-contact-row__title">Jam Toko &amp; Wilayah Layanan</h2>
                    <p className="m-contact-row__text" style={{ marginBottom: '6px' }}>
                      <strong>Buka:</strong> {siteConfig.contact.openingHours}
                    </p>
                    <p className="m-contact-row__text">
                      Melayani {siteConfig.serviceAreas.slice(0, -1).join(', ')}, serta wilayah
                      sekitar Magelang.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom 48x48 Tan-Bordered Quick Action Icon Row */}
              <div>
                <p
                  style={{
                    fontSize: '12.5px',
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    color: 'var(--ink-secondary)',
                    marginBottom: '12px',
                  }}
                >
                  Akses Cepat Kontak &amp; Navigasi
                </p>
                <div className="m-contact-socials">
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m-icon-square"
                    aria-label="Hubungi melalui WhatsApp"
                    title="WhatsApp Kayla Gordyn"
                  >
                    <MessageCircle size={19} strokeWidth={1.7} />
                  </a>
                  <a
                    href={siteConfig.contact.googleMapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="m-icon-square"
                    aria-label="Buka petunjuk arah di Google Maps"
                    title="Petunjuk Arah Google Maps"
                  >
                    <Navigation size={19} strokeWidth={1.7} />
                  </a>
                  <a
                    href={`tel:${siteConfig.contact.whatsappInternational}`}
                    className="m-icon-square"
                    aria-label="Telepon Kayla Gordyn"
                    title="Telepon Kayla Gordyn"
                  >
                    <Phone size={19} strokeWidth={1.7} />
                  </a>
                </div>
              </div>
            </div>

            {/* Right 60% Panel (#637E76) */}
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
};
