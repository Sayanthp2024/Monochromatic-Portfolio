import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chromeverse Centralized Animation & Transition Engine:
 * - Coordinates section-to-section 3D depth & perspective transitions
 * - Magnetic hover on primary/ghost buttons (desktop)
 * - Blur-to-focus entrance on section headers
 * Respects prefers-reduced-motion and cleans up all ScrollTriggers on unmount.
 */
export function useChromeverse(enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const cleanups = [];

    if (!isTouch) {
      const buttons = document.querySelectorAll('.btn-solid, .btn-ghost');
      buttons.forEach((btn) => {
        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
          gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: 'power2.out' });
        };
        const onLeave = () => {
          gsap.to(btn, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
        };
        btn.addEventListener('mousemove', onMove);
        btn.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          btn.removeEventListener('mousemove', onMove);
          btn.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    const ctx = gsap.context(() => {
      // Blur-to-focus section headers
      const headers = document.querySelectorAll('.sec-header');
      headers.forEach((hdr) => {
        gsap.fromTo(
          hdr,
          { filter: 'blur(6px)', opacity: 0.4, y: 18 },
          {
            filter: 'blur(0px)',
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: hdr,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Coordinated 3D depth transitions between major sections
      const sectionTransitions = [
        { selector: '#education', from: { opacity: 0.85, scale: 0.97 }, to: { opacity: 1, scale: 1 } },
        { selector: '#experience', from: { opacity: 0.85, y: 30 }, to: { opacity: 1, y: 0 } },
        { selector: '#contact', from: { opacity: 0.8, scale: 0.96 }, to: { opacity: 1, scale: 1 } },
      ];

      sectionTransitions.forEach(({ selector, from, to }) => {
        const el = document.querySelector(selector);
        if (!el) return;
        gsap.fromTo(el, from, {
          ...to,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.6,
          },
        });
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [enabled]);
}
