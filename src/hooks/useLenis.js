import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setLenisInstance } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initializes Lenis smooth scrolling and synchronizes it with GSAP ScrollTrigger.
 * Cleans up RAF ticker, ScrollTrigger listeners, and Lenis instance on unmount.
 */
export function useLenis(enabled = true) {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (!enabled) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const instance = new Lenis({
      duration: prefersReducedMotion ? 0.1 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    setLenisInstance(instance);
    setLenis(instance);

    const onScroll = () => {
      ScrollTrigger.update();
    };

    instance.on('scroll', onScroll);

    const tick = (time) => {
      instance.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger measurements once fonts and layout settle
    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(refreshId);
      gsap.ticker.remove(tick);
      instance.off('scroll', onScroll);
      instance.destroy();
      setLenisInstance(null);
      setLenis(null);
    };
  }, [enabled]);

  return lenis;
}

