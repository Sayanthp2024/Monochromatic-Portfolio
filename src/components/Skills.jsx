import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Cloud, Database, Monitor, Server } from 'lucide-react';
import { PROFICIENCY_LEVELS, SKILL_CATEGORIES } from '../utils/portfolioData';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const SKILL_ICONS = {
  monitor: Monitor,
  server: Server,
  database: Database,
  cloud: Cloud,
};

export default function Skills() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const profRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Staggered reveal + subtle alternating scroll drift for the 4 skill columns
      const cards = gridRef.current?.querySelectorAll('.skill-col-reveal');
      const drifts = gridRef.current?.querySelectorAll('.skill-col-drift');
      const icons = gridRef.current?.querySelectorAll('.skill-icon svg');

      gsap.fromTo(
        cards,
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );

      drifts?.forEach((el, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          el,
          { y: dir * 14 },
          {
            y: -dir * 14,
            ease: 'none',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      icons?.forEach((icon, idx) => {
        gsap.to(icon, {
          y: idx % 2 === 0 ? -4 : 4,
          rotation: idx % 2 === 0 ? 4 : -4,
          duration: 2.8 + idx * 0.35,
          delay: -(idx * 0.5),
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // Proficiency card reveal + animated bars & percentage counters
      const profCard = profRef.current;
      if (profCard) {
        gsap.fromTo(
          profCard,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: profCard,
              start: 'top 84%',
              once: true,
            },
          }
        );

        const fills = profCard.querySelectorAll('.prof-fill');
        const counters = profCard.querySelectorAll('.prof-count');

        ScrollTrigger.create({
          trigger: profCard,
          start: 'top 80%',
          once: true,
          onEnter: () => {
            fills.forEach((bar) => {
              const targetWidth = bar.dataset.w;
              gsap.to(bar, {
                width: `${targetWidth}%`,
                duration: 1.25,
                ease: 'power3.out',
              });
            });

            counters.forEach((counter) => {
              const target = Number(counter.dataset.to) || 0;
              const obj = { val: 0 };
              gsap.to(obj, {
                val: target,
                duration: 1.3,
                ease: 'power3.out',
                onUpdate: () => {
                  counter.textContent = `${Math.round(obj.val)}%`;
                },
              });
            });
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section" id="skills">
      <div className="wrap">
        <SectionHeader label="// 03 — Skills" title="Tools &" emphasis="Technologies" />

        <div ref={gridRef} className="skills-wrap">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = SKILL_ICONS[category.icon];
            return (
              <div key={category.title} className="skill-col-reveal h-full">
                <div className="skill-col-drift h-full">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="skill-col h-full"
                  >
                    <div className="skill-icon">
                      <Icon />
                    </div>
                    <h3>{category.title}</h3>
                    <ul className="skill-list">
                      {category.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        <div ref={profRef} className="proficiency">
          <h3 className="prof-heading">Proficiency Levels</h3>
          <div className="prof-grid">
            {PROFICIENCY_LEVELS.map((item) => (
              <div key={item.label} className="prof-item">
                <div className="prof-meta">
                  <span>{item.label}</span>
                  <span className="prof-count" data-to={item.percentage}>
                    0%
                  </span>
                </div>
                <div className="prof-bar">
                  <div className="prof-fill" data-w={item.percentage} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
