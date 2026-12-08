import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

/**
 * Splits headings or editorial paragraphs into masked lines/words via SplitType
 * and reveals them cleanly on scroll via GSAP ScrollTrigger.
 */
export function useSplitReveal(targetRef, options = {}) {
  const {
    types = 'lines,words',
    start = 'top 86%',
    duration = 0.9,
    stagger = 0.04,
    delay = 0,
  } = options;

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const split = new SplitType(el, {
      types,
      lineClass: 'split-line',
      wordClass: 'split-word',
    });

    const animatedNodes = split.words?.length ? split.words : split.lines;
    if (!animatedNodes?.length) {
      split.revert();
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        animatedNodes,
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration,
          delay,
          stagger,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        }
      );
    }, targetRef);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [targetRef, types, start, duration, stagger, delay]);
}

