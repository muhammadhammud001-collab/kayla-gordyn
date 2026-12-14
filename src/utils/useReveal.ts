import { useEffect, useState, type RefObject } from 'react';

/**
 * Global scroll Y hook optimized with requestAnimationFrame
 */
export function useWindowScrollY(): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      setScrollY(window.scrollY);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return scrollY;
}

/**
 * Computes normalized progress [0..1] of a section passing through the viewport.
 * mode = 'pinned': 0 when section top hits viewport top, 1 when section bottom hits viewport bottom.
 * mode = 'enter-exit': 0 when section top enters viewport bottom, 1 when section bottom leaves viewport top.
 */
export function useSectionScrollProgress(
  ref: RefObject<HTMLElement | null>,
  mode: 'pinned' | 'enter-exit' = 'enter-exit'
): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    const compute = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      if (mode === 'pinned') {
        const travel = Math.max(1, rect.height - vh);
        const raw = -rect.top / travel;
        setProgress(Math.min(1, Math.max(0, raw)));
      } else {
        const total = rect.height + vh;
        const raw = (vh - rect.top) / Math.max(1, total);
        setProgress(Math.min(1, Math.max(0, raw)));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [ref, mode]);

  return progress;
}

/**
 * IntersectionObserver scroll reveal (supports blur-to-crisp & fade-up reveals)
 */
export function useRevealOnScroll(dependencyKey?: string) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = document.querySelectorAll<HTMLElement>('.reveal, .reveal-blur');

    if (prefersReduced) {
      elements.forEach((el) => {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [dependencyKey]);
}
