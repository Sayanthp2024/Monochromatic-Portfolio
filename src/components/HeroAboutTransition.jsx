import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroAboutTransition.css';

gsap.registerPlugin(ScrollTrigger);

export default function HeroAboutTransition({ isLoaded }) {
  const stageRef = useRef(null);
  const coreRef = useRef(null);
  const outerRingRef = useRef(null);
  const midRingRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!isLoaded) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const stage = stageRef.current;
    const core = coreRef.current;
    const canvas = canvasRef.current;
    if (!stage || !core || !canvas) return undefined;

    const ctx2d = canvas.getContext('2d');
    const isDesktop = window.innerWidth >= 768;
    const particleCount = isDesktop ? 56 : 24;
    let rafId = null;
    let portalProgress = 0;

    const particles = Array.from({ length: particleCount }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 0.12 + Math.random() * 0.85,
      speed: 0.004 + Math.random() * 0.008,
      size: 1 + Math.random() * 1.8,
    }));

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx2d?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    const drawParticles = () => {
      if (ctx2d && portalProgress > 0.02 && portalProgress < 0.98) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const cx = w / 2;
        const cy = h / 2;
        const maxR = Math.hypot(cx, cy);
        const speedBoost = 1 + portalProgress * 5.5;

        ctx2d.clearRect(0, 0, w, h);
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.radius += p.speed * speedBoost;
          if (p.radius > 1.05) p.radius = 0.06;

          const r = p.radius * maxR;
          const x = cx + Math.cos(p.angle) * r;
          const y = cy + Math.sin(p.angle) * r;
          const alpha = Math.sin(portalProgress * Math.PI) * (1 - p.radius * 0.5) * 0.7;

          ctx2d.fillStyle = i % 3 === 0 ? `rgba(198, 255, 77, ${alpha})` : `rgba(242, 240, 234, ${alpha * 0.75})`;
          ctx2d.beginPath();
          ctx2d.arc(x, y, p.size, 0, Math.PI * 2);
          ctx2d.fill();
        }
      } else if (ctx2d) {
        ctx2d.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
      rafId = requestAnimationFrame(drawParticles);
    };

    rafId = requestAnimationFrame(drawParticles);

    const gsCtx = gsap.context(() => {
      const heroEl = document.getElementById('home');
      const aboutEl = document.getElementById('about');
      if (!heroEl || !aboutEl) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutEl,
          start: 'top 115%',
          end: 'top 10%',
          scrub: true,
          onUpdate: (self) => {
            portalProgress = self.progress;
          },
        },
      });

      tl.fromTo(
        stage,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.25, ease: 'power1.out' },
        0
      )
        .fromTo(
          core,
          { scale: 0.25, rotationZ: -25, opacity: 0 },
          { scale: 4.8, rotationZ: 35, opacity: 1, duration: 0.85, ease: 'power2.inOut' },
          0
        )
        .to(
          outerRingRef.current,
          { rotation: 90, duration: 1, ease: 'none' },
          0
        )
        .to(
          midRingRef.current,
          { rotation: -120, duration: 1, ease: 'none' },
          0
        )
        .to(
          stage,
          { autoAlpha: 0, duration: 0.25, ease: 'power1.in' },
          0.75
        );
    }, stageRef);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      gsCtx.revert();
    };
  }, [isLoaded]);

  return (
    <div ref={stageRef} className="hat-portal-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="hat-portal-canvas" />
      <div ref={coreRef} className="hat-portal-core">
        <div ref={outerRingRef} className="hat-ring hat-ring--outer" />
        <div ref={midRingRef} className="hat-ring hat-ring--mid" />
        <div className="hat-ring hat-ring--inner" />
      </div>
    </div>
  );
}
