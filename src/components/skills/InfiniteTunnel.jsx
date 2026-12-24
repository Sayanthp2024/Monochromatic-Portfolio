import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { drawChromeTunnel } from './ChromeRings';
import SkillsOverlay from './SkillsOverlay';
import TechnologyPanels from './TechnologyPanels';
import { TUNNEL_CATEGORIES } from './skillsData';
import './InfiniteTunnel.css';

gsap.registerPlugin(ScrollTrigger);

export default function InfiniteTunnel() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    if (prefersReducedMotion || !isDesktop) return undefined;

    const ctx2d = canvas.getContext('2d');
    const particleCount = window.innerWidth >= 1024 ? 64 : 32;
    const particles = Array.from({ length: particleCount }, () => ({
      angle: Math.random() * Math.PI * 2,
      z: Math.random(),
      speed: 2.2 + Math.random() * 2.5,
      size: 1 + Math.random() * 1.5,
    }));

    let currentProgress = 0;
    let isVisible = true;
    let rafId = null;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx2d?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    const renderLoop = () => {
      if (isVisible && ctx2d) {
        const rect = section.getBoundingClientRect();
        drawChromeTunnel(ctx2d, rect.width, rect.height, currentProgress, particles);
      }
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    const gsCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=2200',
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        onUpdate: (self) => {
          currentProgress = self.progress;
          setProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      gsCtx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="ict-section" id="skills">
      <canvas ref={canvasRef} className="ict-canvas" aria-hidden="true" />
      <TechnologyPanels progress={progress} />
      <SkillsOverlay progress={progress} />

      <div className="ict-mobile-grid">
        <div className="ict-kicker">// 03 — Skills</div>
        {TUNNEL_CATEGORIES.map((cat) => (
          <div key={cat.id} className="ict-mobile-card">
            <span className="ict-cat-num">{cat.num}</span>
            <h3 className="ict-mobile-title">{cat.title}</h3>
            <div className="ict-mobile-pills">
              {cat.skills.map((skill) => (
                <span key={skill.name} className="ict-mobile-pill">
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
