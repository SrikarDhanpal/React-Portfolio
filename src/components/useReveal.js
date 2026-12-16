import { useEffect } from 'react';

const SELECTOR = '.section-header, .neu-card, .timeline-item, .more-item';

/**
 * Fades and slides elements in as they scroll into view.
 * The `reveal` class is only added from JavaScript, so content stays visible
 * without JS, without IntersectionObserver, or with reduced motion enabled.
 */
export default function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return undefined;

    const els = Array.from(document.querySelectorAll(SELECTOR));
    els.forEach((el) => {
      const siblings = Array.from(el.parentElement ? el.parentElement.children : []);
      const i = Math.max(0, siblings.indexOf(el));
      el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 80}ms`);
      el.classList.add('reveal');
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
