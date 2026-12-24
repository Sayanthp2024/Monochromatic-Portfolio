import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ChromePortalBreakthrough.css';

gsap.registerPlugin(ScrollTrigger);

export default function ChromePortalBreakthrough() {
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const secondaryRingRef = useRef(null);
  const trailsRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const stage = stageRef.current;
    const projectsEl = document.getElementById('projects');
    if (!stage || !projectsEl) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: projectsEl,
          start: 'top 115%',
          end: 'top 10%',
          scrub: true,
        },
      });

      tl.fromTo(stage, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18, ease: 'power1.out' }, 0)
        .fromTo(
          textRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
          0.06
        )
        .fromTo(
          ringRef.current,
          { scale: 0.35, borderRadius: '50%', rotateX: 0, rotateZ: -15, opacity: 0.5 },
          { scale: 3.8, borderRadius: '18px', rotateX: 12, rotateZ: 0, opacity: 0.9, duration: 0.85, ease: 'power2.inOut' },
          0.08
        )
        .fromTo(
          secondaryRingRef.current,
          { scale: 0.45, borderRadius: '50%', rotateY: 0, opacity: 0.35 },
          { scale: 4.4, borderRadius: '24px', rotateY: -10, opacity: 0.75, duration: 0.85, ease: 'power2.inOut' },
          0.12
        )
        .fromTo(
          trailsRef.current,
          { opacity: 0, scaleY: 0.6 },
          { opacity: 1, scaleY: 1.15, duration: 0.6, ease: 'power1.out' },
          0.15
        )
        .to(textRef.current, { opacity: 0, y: -16, duration: 0.25, ease: 'power1.in' }, 0.48)
        .to(stage, { autoAlpha: 0, duration: 0.22, ease: 'power1.in' }, 0.78);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="cpb-stage" aria-hidden="true">
      <div ref={trailsRef} className="cpb-trails" />
      <div ref={secondaryRingRef} className="cpb-ring cpb-ring--secondary" />
      <div ref={ringRef} className="cpb-ring" />
      <div ref={textRef} className="cpb-text-wrap">
        <p className="cpb-text">BEYOND THE CODE.</p>
        <div className="cpb-line" />
      </div>
    </div>
  );
}
