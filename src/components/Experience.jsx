import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCE_ITEMS } from '../utils/portfolioData';
import './ExperienceTabs.css';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pathEl = pathRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (pathEl) {
        const len = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: 0.7,
          },
        });
      }

      const cards = section.querySelectorAll('.exp-milestone-card');
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="exp-journey-sec" id="experience">
      <div className="wrap">
        <div className="exp-journey-header">
          <div className="exp-journey-kicker">// 05 — Experience</div>
          <h2 className="exp-journey-title">My Journey-Every Step Shapes Me </h2>
        </div>

        <div className="exp-journey-track">
          <svg
            className="exp-journey-svg"
            viewBox="0 0 260 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="chromePathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#777777" />
                <stop offset="50%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#C0C0C0" />
              </linearGradient>
            </defs>
            <path
              ref={pathRef}
              d="M 130 0 C 210 140, 50 280, 130 420 C 210 560, 50 700, 130 840 L 130 1000"
              fill="none"
              stroke="url(#chromePathGrad)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>

          <div className="exp-milestones">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const sideClass = idx % 2 === 0 ? 'exp-milestone--left' : 'exp-milestone--right';
              return (
                <div
                  key={`${item.subtitle}-${item.title}`}
                  className={`exp-milestone ${sideClass}`}
                >
                  <div className="exp-milestone-node" aria-hidden="true">
                    0{idx + 1}
                  </div>
                  <article className="exp-milestone-card">
                    <div className="exp-card-top">
                      <span className="exp-card-org">{item.subtitle}</span>
                      <span className="exp-card-date">{item.date}</span>
                    </div>
                    <h3 className="exp-card-role">{item.title}</h3>
                    <p className="exp-card-desc">{item.description}</p>
                    {item.tags?.length ? (
                      <div className="exp-card-tags">
                        {item.tags.map((tag) => (
                          <span key={tag} className="exp-card-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        <div className="exp-horizon">
          <p className="exp-horizon-text">THE JOURNEY CONTINUES...</p>
        </div>
      </div>
    </section>
  );
}
