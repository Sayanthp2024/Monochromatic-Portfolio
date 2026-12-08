import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSplitReveal } from '../hooks/useSplitReveal';

gsap.registerPlugin(ScrollTrigger);

export default function SectionHeader({ label, title, emphasis, className = '' }) {
  const headerRef = useRef(null);
  const labelRef = useRef(null);
  const titleRef = useRef(null);

  useSplitReveal(titleRef, {
    types: 'lines,words',
    start: 'top 86%',
    duration: 0.95,
    stagger: 0.055,
  });

  useEffect(() => {
    const el = labelRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, x: -16, letterSpacing: '0.26em' },
        {
          opacity: 1,
          x: 0,
          letterSpacing: '0.15em',
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={headerRef} className={`sec-header ${className}`.trim()}>
      <div ref={labelRef} className="sec-label">
        {label}
      </div>
      <h2 ref={titleRef} className="sec-title">
        {title} <em>{emphasis}</em>
      </h2>
    </div>
  );
}
