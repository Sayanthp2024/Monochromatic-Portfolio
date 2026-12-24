import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { drawChromeTunnel } from './ChromeRings';
import { SKILL_CHAPTERS } from './skillsData';
import './InfiniteSkillTunnel.css';

gsap.registerPlugin(ScrollTrigger);

export default function InfiniteSkillTunnel() {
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
    const particleCount = window.innerWidth >= 1024 ? 60 : 28;
    const particles = Array.from({ length: particleCount }, () => ({
      angle: Math.random() * Math.PI * 2,
      z: Math.random(),
      speed: 2.2 + Math.random() * 2.4,
      size: 1 + Math.random() * 1.4,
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
        end: '+=2600',
        pin: true,
        pinSpacing: true,
        scrub: 0.65,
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

  const isOpening = progress < 0.08;
  const isEnding = progress >= 0.9;
  const chapterIndex = Math.min(
    SKILL_CHAPTERS.length - 1,
    Math.max(0, Math.floor(((progress - 0.08) / 0.82) * SKILL_CHAPTERS.length))
  );
  const activeChapter = SKILL_CHAPTERS[chapterIndex];

  return (
    <section ref={sectionRef} className="ist-sec" id="skills">
      <canvas ref={canvasRef} className="ist-canvas" aria-hidden="true" />

      <div className="ist-overlay">
        <div className="ist-top">
          <span className="ist-kicker">SKILLS / 06</span>
          <div className="ist-progress-track" aria-hidden="true">
            <div
              className="ist-progress-fill"
              style={{ transform: `scaleX(${Math.max(0.04, progress).toFixed(3)})` }}
            />
          </div>
        </div>

        <div className="ist-center" aria-live="polite">
          {isOpening ? (
            <>
              <span className="ist-chapter-num">BEYOND THE CODE.</span>
              <h2 className="ist-chapter-title">INTO MY DIGITAL UNIVERSE.</h2>
            </>
          ) : isEnding ? (
            <>
              <span className="ist-chapter-num">06 / 06 COMPLETE</span>
              <h2 className="ist-chapter-title">THE JOURNEY NEVER STOPS.</h2>
            </>
          ) : (
            <>
              <span className="ist-chapter-num">CHAPTER {activeChapter.num}</span>
              <h2 className="ist-chapter-title">{activeChapter.title}</h2>
              <p className="ist-chapter-sub">{activeChapter.subtitle}</p>
              <div className="ist-chips">
                {activeChapter.skills.map((skill) => (
                  <span key={skill} className="ist-chip">
                    {skill}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="ist-nav-dots" aria-hidden="true">
          {SKILL_CHAPTERS.map((ch, idx) => (
            <span
              key={ch.id}
              className={`ist-dot ${!isOpening && !isEnding && idx === chapterIndex ? 'is-active' : ''}`}
            />
          ))}
        </div>
      </div>

      <div className="ist-mobile">
        <div className="ist-kicker">SKILLS / 06</div>
        {SKILL_CHAPTERS.map((ch) => (
          <div key={ch.id} className="ist-mobile-card">
            <span className="ist-chapter-num">CHAPTER {ch.num}</span>
            <h3 className="ist-mobile-title">{ch.title}</h3>
            <div className="ist-mobile-chips">
              {ch.skills.map((skill) => (
                <span key={skill} className="ist-mobile-chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
