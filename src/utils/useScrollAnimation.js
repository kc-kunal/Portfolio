import { useEffect } from 'react';

const REVEAL_SELECTOR =
  '.wodniack-reveal, .wodniack-wipe, .reveal-on-scroll, .reveal-fade-up, [data-reveal]';

/**
 * Scroll animation engine inspired by wodniack.dev:
 * - Drives normalized --scroll-progress (0..1) and --offset-y (px) on [data-scroll-track]
 *   directly via style.setProperty in requestAnimationFrame (zero React re-renders).
 * - Reveals [data-reveal] / .wodniack-reveal / .wodniack-wipe elements via IntersectionObserver
 *   with immediate above-the-fold reveal, reduced-motion bypass, and safety fallback.
 */
export function useScrollAnimation() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = () => Array.from(document.querySelectorAll(REVEAL_SELECTOR));

    if (prefersReduced) {
      revealEls().forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const revealElement = (el) => {
      el.classList.add('is-revealed');
    };

    const revealInView = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      revealEls().forEach((el) => {
        if (!el.classList.contains('is-revealed')) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh + 60) {
            revealElement(el);
          }
        }
      });
    };

    revealInView();

    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealElement(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { root: null, rootMargin: '0px 0px 40px 0px', threshold: 0.05 }
      );

      revealEls().forEach((el) => {
        if (!el.classList.contains('is-revealed')) {
          observer.observe(el);
        }
      });
    }

    // Track continuous scroll progress for wodniack-style CSS variable math
    const trackedNodes = Array.from(document.querySelectorAll('[data-scroll-track]'));
    const bitNodes = Array.from(document.querySelectorAll('[data-wodniack-bit]'));
    let rafId = null;

    const updateScrollVars = () => {
      rafId = null;
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY;

      trackedNodes.forEach((node) => {
        const rect = node.getBoundingClientRect();
        const total = rect.height + vh;
        const rawProgress = total > 0 ? (vh - rect.top) / total : 0;
        const clamped = Math.max(0, Math.min(1, rawProgress));
        const offsetY = (clamped - 0.5) * 320;

        node.style.setProperty('--scroll-progress', clamped.toFixed(4));
        node.style.setProperty('--offset-y', `${offsetY.toFixed(1)}px`);
      });

      // Deterministic bit-flip cadence on wodniack binary separators
      if (bitNodes.length > 0) {
        const phase = Math.floor(scrollY / 45);
        bitNodes.forEach((bit, idx) => {
          const isOne = ((phase + idx * 3) % 5) < 2;
          bit.classList.toggle('is-one', isOne);
        });
      }

      revealInView();
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollVars);
      }
    };

    updateScrollVars();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const safetyTimer = setTimeout(() => {
      revealEls().forEach(revealElement);
    }, 900);

    return () => {
      if (observer) observer.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearTimeout(safetyTimer);
    };
  }, []);
}
