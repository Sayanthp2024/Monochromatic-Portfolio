import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const fillRef = useRef(null);
  const textRef = useRef(null);
  const tlRef = useRef(null);

  const handleSkip = useCallback(() => {
    if (tlRef.current) tlRef.current.kill();
    if (onComplete) onComplete();
    if (loaderRef.current) {
      gsap.to(loaderRef.current, {
        opacity: 0,
        duration: 0.25,
        onComplete: () => {
          if (loaderRef.current) loaderRef.current.style.display = 'none';
        },
      });
    }
  }, [onComplete]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      let triggered = false;
      const triggerHero = () => {
        if (!triggered) {
          triggered = true;
          if (onComplete) onComplete();
        }
      };

      const tl = gsap.timeline();
      tlRef.current = tl;

      if (prefersReducedMotion) {
        tl.to(fillRef.current, { width: '100%', duration: 0.25 }).to(loaderRef.current, {
          opacity: 0,
          duration: 0.25,
          onStart: triggerHero,
          onComplete: () => {
            if (loaderRef.current) loaderRef.current.style.display = 'none';
          },
        });
        return;
      }

      tl.fromTo(
        textRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
      )
        .to(
          fillRef.current,
          {
            width: '100%',
            duration: 1.1,
            ease: 'power2.inOut',
          },
          '-=0.15'
        )
        .to(textRef.current, {
          opacity: 0,
          y: -14,
          duration: 0.3,
          ease: 'power2.in',
        })
        .to(
          loaderRef.current,
          {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            onStart: () => {
              if (loaderRef.current) loaderRef.current.style.pointerEvents = 'none';
            },
            onComplete: () => {
              if (loaderRef.current) loaderRef.current.style.display = 'none';
              triggerHero();
            },
          },
          '-=0.1'
        );
    }, loaderRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="loader" id="loader" aria-live="polite">
      <div className="cv-loader-sweep" aria-hidden="true" />
      <div className="cv-loader-ring" aria-hidden="true" />
      <div className="loader-box text-center">
        <span ref={textRef} className="loader-name">
          Sayyyifiyinngggg...
        </span>
        <div className="loader-progress">
          <div ref={fillRef} className="loader-fill" id="loaderFill" />
        </div>
      </div>
      <button type="button" className="cv-skip-btn" onClick={handleSkip}>
        Skip Intro
      </button>
    </div>
  );
}
