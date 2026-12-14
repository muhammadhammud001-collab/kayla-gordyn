import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { buildWhatsAppUrl, WHATSAPP_TEMPLATES } from '../utils/whatsapp';
import { KaylaWireframeMark } from './Header';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="m-footer">
      <div className="m-container">
        <div className="m-footer__top">
          {/* Col 1: White Wireframe Brand + Tagline */}
          <div>
            <Link to="/" className="m-brand m-brand--light">
              <KaylaWireframeMark className="m-brand__mark" />
              <span className="m-brand__text">
                <span className="m-brand__top">KAYLA</span>
                <span className="m-brand__bottom">GORDYN</span>
              </span>
            </Link>
            <p className="m-footer__quote">
              Solusi gordyn custom, vitrase, blinds, dan dekorasi dinding untuk menghadirkan
              kenyamanan di setiap ruang.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h2 className="m-footer__col-title">Quick Links</h2>
            <ul className="m-footer__list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/blog">Blog</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
              <li>
                <Link to="/portfolio">Portfolio</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Produk & Layanan */}
          <div>
            <h2 className="m-footer__col-title">Layanan</h2>
            <ul className="m-footer__list">
              <li>
                <Link to="/services#custom-curtains">Custom Curtains &amp; Gordyn</Link>
              </li>
              <li>
                <Link to="/services#vitrase">Vitrase</Link>
              </li>
              <li>
                <Link to="/services#window-blinds">Window Blinds</Link>
              </li>
              <li>
                <Link to="/services#wallpaper-wallfoam">Wallpaper &amp; Wallfoam</Link>
              </li>
              <li>
                <Link to="/services#rails-accessories">Rel &amp; Aksesori</Link>
              </li>
              <li>
                <Link to="/services#installation-repair">Survei &amp; Pemasangan</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h2 className="m-footer__col-title">Contact</h2>
            <ul className="m-footer__list">
              <li>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_TEMPLATES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {siteConfig.contact.phoneDisplay} (WhatsApp)
                </a>
              </li>
              <li>Buka: {siteConfig.contact.openingHours}</li>
              <li>{siteConfig.contact.addressFull}</li>
              <li>
                <a
                  href={siteConfig.contact.googleMapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  Buka Petunjuk Arah Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Thin Full-Width Rule & Attribution / Preview Disclaimer */}
      <div className="m-footer__bar">
        <div className="m-container m-footer__bar-inner">
          <span>
            &copy; {CURRENT_YEAR} {siteConfig.brandName} ({siteConfig.businessName}) — Mertoyudan,
            Magelang
          </span>
          <span>{siteConfig.previewDisclaimer}</span>
        </div>
      </div>

      {/* Giant Dual Italiana Watermark Marquee Clipped Along Bottom Edge */}
      <div className="m-footer__watermark" aria-hidden="true">
        <div className="m-footer__watermark-track">
          <span className="m-footer__watermark-text">KAYLA GORDYN</span>
          <span className="m-footer__watermark-text">KAYLA GORDYN</span>
          <span className="m-footer__watermark-text">KAYLA GORDYN</span>
          <span className="m-footer__watermark-text">KAYLA GORDYN</span>
        </div>
      </div>
    </footer>
  );
};
