import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SkillCategory from './SkillCategory';
import SkillUniverse from './SkillUniverse';
import { SKILL_CATEGORIES } from './skillsData';
import './SkillsSection.css';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const [activeCategoryId, setActiveCategoryId] = useState(SKILL_CATEGORIES[0].id);
  const [constellationExpanded, setConstellationExpanded] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 960;

    if (prefersReducedMotion || !isDesktop) {
      setConstellationExpanded(true);
      setActiveCategoryId('all');
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: '+=1600',
        pin: true,
        pinSpacing: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          if (p < 0.22) {
            setActiveCategoryId('development');
            setConstellationExpanded(false);
          } else if (p < 0.44) {
            setActiveCategoryId('programming');
            setConstellationExpanded(false);
          } else if (p < 0.66) {
            setActiveCategoryId('tools');
            setConstellationExpanded(false);
          } else if (p < 0.84) {
            setActiveCategoryId('creative');
            setConstellationExpanded(false);
          } else {
            setActiveCategoryId('all');
            setConstellationExpanded(true);
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="skc-section" id="skills">
      <div className="skc-wrap">
        <div className="skc-header">
          <div className="skc-kicker">// 03 — Digital Constellation</div>
          <h2 ref={titleRef} className="skc-title">
            MY CREATIVE TOOLKIT
          </h2>
        </div>

        <div className="skc-stage">
          <SkillUniverse
            activeCategoryId={activeCategoryId}
            constellationExpanded={constellationExpanded}
          />

          <div className="skc-categories">
            {SKILL_CATEGORIES.map((category) => (
              <SkillCategory
                key={category.id}
                category={category}
                isActive={activeCategoryId === 'all' || activeCategoryId === category.id}
                onSelect={(id) => {
                  setActiveCategoryId(id);
                  setConstellationExpanded(false);
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
