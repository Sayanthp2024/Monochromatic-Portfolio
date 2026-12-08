import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TICKER_ITEMS } from '../utils/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function Ticker() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);

  const doubledItems = [...TICKER_ITEMS, ...TICKER_ITEMS];

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let direction = 1;
    let isHovered = false;

    const ctx = gsap.context(() => {
      // Remove CSS keyframe animation when GSAP drives velocity-reactive marquee
      track.style.animation = 'none';

      const loopTween = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 22,
        ease: 'none',
      });

      const skewTo = gsap.quickTo(track, 'skewX', {
        duration: 0.4,
        ease: 'power3.out',
      });

      const timeScaleTo = gsap.quickTo(loopTween, 'timeScale', {
        duration: 0.45,
        ease: 'power3.out',
      });

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          if (Math.abs(velocity) > 30) {
            direction = velocity >= 0 ? 1 : -1;
          }
          const boost = gsap.utils.clamp(-3.5, 3.5, velocity / 450);
          const targetScale = isHovered ? 0.25 * direction : direction + boost;
          timeScaleTo(targetScale);
          skewTo(gsap.utils.clamp(-3, 3, velocity / 600));
        },
      });

      const handleEnter = () => {
        isHovered = true;
        timeScaleTo(0.2 * direction);
      };

      const handleLeave = () => {
        isHovered = false;
        timeScaleTo(direction);
        skewTo(0);
      };

      wrap.addEventListener('mouseenter', handleEnter);
      wrap.addEventListener('mouseleave', handleLeave);

      return () => {
        wrap.removeEventListener('mouseenter', handleEnter);
        wrap.removeEventListener('mouseleave', handleLeave);
      };
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="ticker" aria-label="Technology Stack">
      <div ref={trackRef} className="ticker-track">
        {doubledItems.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="sep" aria-hidden="true">
              ◆
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
