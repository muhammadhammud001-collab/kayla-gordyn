import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
  galleryItems,
  ILLUSTRATIVE_PHOTO_LABEL,
} from '../data/gallery';
import { ManorPrimaryButton } from './WhatsAppButton';
import { useRevealOnScroll } from '../utils/useReveal';

interface GalleryGridProps {
  limit?: number;
  showFilter?: boolean;
}

/**
 * 1:1 Recreation of Manor Interiors' `.signature-project` stacked sticky showcase:
 * - 2fr (3:2 landscape image left) + 16px gap + 1fr (bottom-aligned title, category, map-pin context right)
 * - `position: sticky; top: 100px` stacking effect on desktop + `.reveal-blur` scroll transition
 * - Interactive category filter + sharp architectural Lightbox on click
 */
export const GalleryGrid: React.FC<GalleryGridProps> = ({
  limit,
  showFilter = true,
}) => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All Inspiration');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    const list =
      activeCategory === 'All Inspiration'
        ? galleryItems
        : galleryItems.filter((item) => item.categories.includes(activeCategory));
    return limit ? list.slice(0, limit) : list;
  }, [activeCategory, limit]);

  useRevealOnScroll(`${activeCategory}-${filteredItems.length}`);

  const selectedItem: GalleryItem | null =
    selectedIndex !== null && filteredItems[selectedIndex]
      ? filteredItems[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, filteredItems.length]);

  return (
    <div>
      {showFilter && (
        <>
          <div
            className="m-filter-strip"
            role="tablist"
            aria-label="Filter kategori inspirasi dekorasi jendela"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`m-filter-pill ${isActive ? 'm-filter-pill--active' : ''}`.trim()}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedIndex(null);
                  }}
                  id={`gallery-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p
            style={{
              fontSize: '13.5px',
              letterSpacing: '0.05em',
              color: 'var(--ink-secondary)',
              marginBottom: '36px',
            }}
          >
            <strong style={{ color: 'var(--accent-tan)', textTransform: 'uppercase' }}>
              {ILLUSTRATIVE_PHOTO_LABEL}
            </strong>{' '}
            — Referensi penataan warna, bahan, dan cahaya untuk membantu menentukan karakter ruang
            Anda ({filteredItems.length} inspirasi).
          </p>
        </>
      )}

      {/* Sticky Stacking Project Items */}
      <div className="m-projects-stack">
        {filteredItems.map((item, idx) => (
          <article
            key={item.id}
            className="m-project-item reveal-blur"
            style={{ zIndex: idx + 1 }}
            onClick={() => setSelectedIndex(idx)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedIndex(idx);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Lihat detail inspirasi ${item.title}`}
            id={`gallery-item-${item.id}`}
          >
            <div className="m-project-item__media">
              <img src={item.image} alt={item.alt} loading="lazy" />
              {item.isIllustrative && (
                <span className="m-project-item__badge">{ILLUSTRATIVE_PHOTO_LABEL}</span>
              )}
            </div>

            <div className="m-project-item__info">
              <h3 className="m-project-item__title">{item.title}</h3>
              <p className="m-project-item__cat">{item.materialNote}</p>
              <div className="m-project-item__loc">
                <MapPin size={18} strokeWidth={1.6} aria-hidden="true" />
                <span>{item.roomContext}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Sharp Architectural Lightbox */}
      {selectedItem && selectedIndex !== null && (
        <div
          className="m-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedIndex(null);
          }}
        >
          <div className="m-lightbox__dialog">
            <button
              type="button"
              className="m-lightbox__close"
              onClick={() => setSelectedIndex(null)}
              aria-label="Tutup pratinjau gambar"
              id="lightbox-close-btn"
            >
              <X size={20} />
            </button>

            <div className="m-lightbox__media">
              <img src={selectedItem.image} alt={selectedItem.alt} />
            </div>

            <div className="m-lightbox__body">
              <div>
                <span className="m-eyebrow">{selectedItem.roomContext}</span>
                <h3
                  id="lightbox-title"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '30px',
                    fontWeight: 500,
                    lineHeight: 1.18,
                    color: 'var(--ink-primary)',
                    marginBottom: '12px',
                  }}
                >
                  {selectedItem.title}
                </h3>
                <p className="m-body-sm" style={{ marginBottom: '16px' }}>
                  {selectedItem.description}
                </p>
                <p
                  style={{
                    fontSize: '14px',
                    padding: '10px 14px',
                    backgroundColor: 'var(--bg-sand)',
                    marginBottom: '12px',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <strong>Material:</strong> {selectedItem.materialNote}
                </p>
                {selectedItem.isIllustrative && (
                  <p style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
                    {ILLUSTRATIVE_PHOTO_LABEL}
                  </p>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <ManorPrimaryButton
                  label="Tanyakan Gaya Ini via WhatsApp"
                  whatsappMessage={`Halo Kayla Gordyn, saya tertarik dengan inspirasi "${selectedItem.title}" (${selectedItem.materialNote}) dan ingin berkonsultasi untuk ruangan saya.`}
                  fullWidth
                />

                {filteredItems.length > 1 && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '12px',
                      borderTop: '1px solid var(--border-dark)',
                    }}
                  >
                    <button
                      type="button"
                      className="m-filter-pill"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <ArrowLeft size={14} /> Prev
                      </span>
                    </button>
                    <span style={{ fontSize: '13.5px' }}>
                      {selectedIndex + 1} / {filteredItems.length}
                    </span>
                    <button
                      type="button"
                      className="m-filter-pill"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                      }
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        Next <ArrowRight size={14} />
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
