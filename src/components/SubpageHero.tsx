import React, { useRef } from 'react';
import { useSectionScrollProgress } from '../utils/useReveal';

interface SubpageHeroProps {
  lines: string[];
  image: string;
  imageAlt: string;
}

/**
 * 1:1 Recreation of Manor Interiors' GSAP ScrollTrigger Pinned Subpage Hero:
 * Pins the giant centered Italiana H1 while the angled center photograph flies
 * upward (-150% Y) and rotates counter-clockwise (-50deg) as the user scrolls.
 */
export const SubpageHero: React.FC<SubpageHeroProps> = ({ lines, image, imageAlt }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progress = useSectionScrollProgress(sectionRef, 'pinned');

  const translateYPercent = -progress * 165;
  const rotateDeg = -5 - progress * 46;
  const opacity = progress > 0.88 ? Math.max(0, 1 - (progress - 0.88) / 0.12) : 1;

  return (
    <section ref={sectionRef} className="m-subpage-hero">
      <div className="m-subpage-hero__sticky">
        <h1 className="m-subpage-hero__title">
          {lines.map((line, i) => (
            <React.Fragment key={line}>
              {line}
              {i < lines.length - 1 && <br />}
            </React.Fragment>
          ))}
        </h1>

        <div
          className="m-subpage-hero__photo"
          style={{
            transform: `translate3d(0, ${translateYPercent}%, 0) rotate(${rotateDeg}deg)`,
            opacity,
          }}
        >
          <img src={image} alt={imageAlt} />
        </div>
      </div>
    </section>
  );
};
