import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Timeline({ items, variant = 'exp' }) {
  const containerRef = useRef(null);
  const trackFillRef = useRef(null);

  const prefix = variant === 'edu' ? 'edu' : 'exp';
  const subtitleClass = variant === 'edu' ? 'edu-school' : 'exp-company';

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Scrubbed vertical line progress synced with scroll
      gsap.fromTo(
        trackFillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );

      // Reveal each timeline item cleanly with alternating drift + scrubbed parallax
      const rows = container.querySelectorAll(`.${prefix}-item`);
      rows.forEach((row, idx) => {
        const dot = row.querySelector(`.${prefix}-dot`);
        const content = row.querySelectorAll(`.${prefix}-date, .${prefix}-body-reveal`);
        const driftWrap = row.querySelector('.timeline-drift');
        const dir = idx % 2 === 0 ? -1 : 1;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 84%',
            once: true,
          },
        });

        tl.fromTo(
          dot,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2)' }
        ).fromTo(
          content,
          { x: dir * 24, y: 24, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' },
          '-=0.25'
        );

        if (driftWrap) {
          gsap.fromTo(
            driftWrap,
            { y: dir * 12 },
            {
              y: -dir * 12,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefix]);

  return (
    <div ref={containerRef} className={`${prefix}-timeline`}>
      <div className="timeline-track" aria-hidden="true" />
      <div ref={trackFillRef} className="timeline-track-fill" aria-hidden="true" />

      {items.map((item, idx) => (
        <div key={`${item.title}-${idx}`} className={`${prefix}-item`}>
          <div className={`${prefix}-dot`} />
          <div className={`${prefix}-date`}>{item.date}</div>
          <div className={`${prefix}-body-reveal`}>
            <div className="timeline-drift">
              <motion.div
                whileHover={{ x: 6, y: -2 }}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className={`${prefix}-body`}
              >
                <h3>{item.title}</h3>
                <span className={subtitleClass}>{item.subtitle}</span>
                <p>{item.description}</p>
                <div className={`${prefix}-tags`}>
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
