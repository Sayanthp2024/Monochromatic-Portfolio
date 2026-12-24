import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BookScene from './BookScene';
import EducationMobile from './EducationMobile';
import './education.css';

gsap.registerPlugin(ScrollTrigger);

export default function EducationSection() {
  const sectionRef = useRef(null);
  const envCanvasRef = useRef(null);
  const cameraRef = useRef(null);
  const bookRef = useRef(null);
  const coverRef = useRef(null);
  const pageRefs = useRef([]);
  const portalRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = envCanvasRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    if (prefersReducedMotion || !isDesktop) return undefined;

    // Subtle floating silver particles in 3D environment
    let rafId = null;
    const ctx2d = canvas?.getContext('2d');
    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vy: -0.0003 - Math.random() * 0.0005,
      size: 0.8 + Math.random() * 1.4,
      alpha: 0.15 + Math.random() * 0.4,
    }));

    const resize = () => {
      if (!canvas) return;
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx2d?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const drawParticles = () => {
      if (ctx2d && canvas) {
        const w = section.clientWidth;
        const h = section.clientHeight;
        ctx2d.clearRect(0, 0, w, h);
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.y += p.vy;
          if (p.y < 0) p.y = 1;
          ctx2d.fillStyle = `rgba(229, 229, 229, ${p.alpha})`;
          ctx2d.beginPath();
          ctx2d.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
      rafId = requestAnimationFrame(drawParticles);
    };
    rafId = requestAnimationFrame(drawParticles);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=2000',
          pin: true,
          pinSpacing: true,
          scrub: 0.65,
        },
      });

      // Scene 1: Camera dolly-in & slight orbit + Book awakens & cover opens
      tl.fromTo(
        cameraRef.current,
        { scale: 0.82, rotateX: 14, rotateY: -14 },
        { scale: 1.04, rotateX: 3, rotateY: 4, duration: 0.4, ease: 'power2.out' },
        0
      )
        .fromTo(
          bookRef.current,
          { opacity: 0.35, y: 24 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
          0
        )
        .to(coverRef.current, { rotateY: -162, duration: 0.34, ease: 'power2.inOut' }, 0.14);

      // Scene 2: Curved 3D page turn from Chapter 01 to Chapter 02 + camera shift
      const firstPage = pageRefs.current[0];
      if (firstPage) {
        tl.to(
          firstPage,
          { rotateY: -158, skewY: -3, opacity: 0, duration: 0.36, ease: 'power2.inOut' },
          0.48
        );
      }
      tl.to(cameraRef.current, { rotateY: -4, scale: 1.08, duration: 0.36, ease: 'power1.inOut' }, 0.48);

      // Scene 3: Camera pullback + Academic Portal emergence
      tl.to(cameraRef.current, { scale: 0.78, rotateX: 0, rotateY: 0, opacity: 0, duration: 0.24, ease: 'power1.in' }, 0.82)
        .fromTo(
          portalRef.current,
          { opacity: 0, scale: 0.68 },
          { opacity: 1, scale: 1.12, duration: 0.28, ease: 'power2.out' },
          0.84
        );
    }, sectionRef);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="chr-sec" id="education">
      <canvas ref={envCanvasRef} className="chr-env-canvas" aria-hidden="true" />
      <div className="chr-orbit-ring chr-orbit-ring--1" aria-hidden="true" />
      <div className="chr-orbit-ring chr-orbit-ring--2" aria-hidden="true" />
      <div className="chr-sphere chr-sphere--1" aria-hidden="true" />
      <div className="chr-sphere chr-sphere--2" aria-hidden="true" />
      <div className="chr-sphere chr-sphere--3" aria-hidden="true" />

      <div className="wrap">
        <div className="chr-header">
          <div className="chr-kicker">EDUCATION</div>
          <h2 className="chr-title">
            The Chronicles 
            <br />
            Of Learning 
          </h2>
          <p className="chr-subtitle">Every chapter builds a new version of me.</p>
        </div>

        <BookScene
          cameraRef={cameraRef}
          bookRef={bookRef}
          coverRef={coverRef}
          pageRefs={pageRefs}
          portalRef={portalRef}
        />

        <EducationMobile />
      </div>
    </section>
  );
}
