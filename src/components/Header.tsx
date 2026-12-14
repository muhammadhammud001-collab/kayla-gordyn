import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { ManorPrimaryButton } from './WhatsAppButton';
import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';

const NAV_ITEMS = [
  { label: 'HOME', path: '/' },
  { label: 'PORTFOLIO', path: '/portfolio' },
  { label: 'SERVICES', path: '/services' },
  { label: 'ABOUT', path: '/about' },
  { label: 'BLOG', path: '/blog' },
  { label: 'CONTACT', path: '/contact' },
];

export const KaylaWireframeMark: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 52 50"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Architectural Window & Perspective Frame Wireframe in #C69774 */}
    <path
      d="M7 44V16L24 7V44H7Z"
      stroke="#C69774"
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    <path
      d="M24 17L44 12V44H24"
      stroke="#C69774"
      strokeWidth="1.5"
      strokeLinejoin="miter"
    />
    <path
      d="M3 44H48"
      stroke="#C69774"
      strokeWidth="1.5"
    />
    {/* Architectural Drapery Fold Lines */}
    <path
      d="M12 17C14.8 25 14.8 34 11.5 44"
      stroke="#C69774"
      strokeWidth="1.25"
    />
    <path
      d="M38 15.5C35.5 24.5 35.5 34 38.5 44"
      stroke="#C69774"
      strokeWidth="1.25"
    />
    <rect
      x="18"
      y="29"
      width="12"
      height="15"
      stroke="#C69774"
      strokeWidth="1.4"
      fill="none"
    />
  </svg>
);

export const Header: React.FC = () => {
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const menuOpen = openForPathname === location.pathname;

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 18);

      if (current > 120 && current > lastScrollY.current + 6) {
        setHidden(true);
      } else if (current < lastScrollY.current - 6 || current <= 80) {
        setHidden(false);
      }
      lastScrollY.current = current;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPathname(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <header
        className={[
          'm-navbar',
          hidden && !menuOpen ? 'm-navbar--hidden' : '',
          scrolled ? 'm-navbar--scrolled' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div className="m-navbar__inner">
          <Link
            to="/"
            className="m-brand"
            aria-label="Kayla Gordyn Magelang — Halaman Utama"
            onClick={() => setOpenForPathname(null)}
          >
            <KaylaWireframeMark className="m-brand__mark" />
            <span className="m-brand__text">
              <span className="m-brand__top">KAYLA</span>
              <span className="m-brand__bottom">GORDYN</span>
            </span>
          </Link>

          <nav className="m-nav-links" aria-label="Navigasi Utama">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `m-nav-link ${isActive ? 'm-nav-link--active' : ''}`.trim()
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="m-nav-toggle"
            onClick={() =>
              setOpenForPathname((prev) =>
                prev === location.pathname ? null : location.pathname
              )
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            id="mobile-menu-toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`m-mobile-menu ${menuOpen ? 'm-mobile-menu--open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Navigasi Seluler">
          <ul className="m-mobile-menu__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  onClick={() => setOpenForPathname(null)}
                  className={({ isActive }) =>
                    `m-mobile-menu__link ${isActive ? 'm-mobile-menu__link--active' : ''}`.trim()
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <p className="m-body-sm">
            {siteConfig.contact.addressShort} • Buka {siteConfig.contact.openingHoursShort}
          </p>
          <ManorPrimaryButton
            label="Konsultasi via WhatsApp"
            whatsappMessage={WHATSAPP_TEMPLATES.general}
            fullWidth
            onClick={() => setOpenForPathname(null)}
          />
        </div>
      </div>
    </>
  );
};
