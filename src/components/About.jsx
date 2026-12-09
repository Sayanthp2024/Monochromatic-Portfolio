import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Briefcase, Download, Globe, GraduationCap, MapPin } from 'lucide-react';
import aboutPhoto from '../assets/about-me.png';
import { useSplitReveal } from '../hooks/useSplitReveal';
import { ABOUT_FACTS } from '../utils/portfolioData';
import Button from './Button';

gsap.registerPlugin(ScrollTrigger);

const FACT_ICONS = {
  'graduation-cap': GraduationCap,
  'map-pin': MapPin,
  briefcase: Briefcase,
  globe: Globe,
};

export default function About() {
  const sectionRef = useRef(null);
  const photoWrapRef = useRef(null);
  const photoFrameRef = useRef(null);
  const photoImgRef = useRef(null);
  const photoBorderRef = useRef(null);
  const photoTagRef = useRef(null);
  const contentRef = useRef(null);
  const titleRef = useRef(null);
  const leadRef = useRef(null);

  useSplitReveal(titleRef, {
    types: 'lines,words',
    start: 'top 84%',
    duration: 0.95,
    stagger: 0.05,
  });

  useSplitReveal(leadRef, {
    types: 'lines,words',
    start: 'top 84%',
    duration: 0.75,
    stagger: 0.018,
    delay: 0.08,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Scroll-synced architectural curtain reveal on frame + scale settle on inner portrait
      gsap.fromTo(
        photoFrameRef.current,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: photoWrapRef.current,
            start: 'top 88%',
            end: 'top 38%',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        photoImgRef.current,
        { scale: 1.2 },
        {
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: photoWrapRef.current,
            start: 'top 88%',
            end: 'top 38%',
            scrub: 0.7,
          },
        }
      );

      // Continuous scroll-linked parallax inside the masked frame
      gsap.fromTo(
        photoImgRef.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Counter-parallax on offset architectural border + floating location tag
      gsap.fromTo(
        photoBorderRef.current,
        { y: 16, x: -4 },
        {
          y: -18,
          x: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        photoTagRef.current,
        { y: -8, x: -4 },
        {
          y: 12,
          x: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Scroll-synced staggered body paragraphs, facts, and action buttons reveal
      const blocks = contentRef.current?.querySelectorAll('.about-stagger');
      gsap.fromTo(
        blocks,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 86%',
            end: 'top 32%',
            scrub: 0.7,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section" id="about">
      <div className="wrap">
        <div className="about-grid">
          <div className="about-photo-col" ref={photoWrapRef}>
            <div className="about-photo-wrap">
              <div ref={photoFrameRef} className="about-photo-frame">
                <img
                  ref={photoImgRef}
                  src={aboutPhoto}
                  alt="Sayanth"
                  className="about-photo"
                />
              </div>
              <div ref={photoBorderRef} className="about-photo-border" aria-hidden="true" />
              <div ref={photoTagRef} className="about-photo-tag">
                <MapPin /> Kannur, Kerala
              </div>
            </div>
          </div>

          <div ref={contentRef} className="about-content">
            <div className="sec-label about-stagger">// 01 — About Me</div>
            <h2 ref={titleRef} className="sec-title">
              The Mind
              <br />
              <em>Behind the Code</em>
            </h2>
            <p className="font-serif italic text-base md:text-lg tracking-[0.04em] text-[#e8e1d5]/75 -mt-4 mb-6 about-stagger">
              Developer &times; Designer
            </p>

            <p ref={leadRef} className="about-lead">
              I’m <strong>Sayanth P</strong>, a third-year B.Tech Information Technology student
              with a passion for building innovative and user-centric digital solutions.
            </p>
            <p className="about-body about-stagger">
              I enjoy exploring modern technologies, developing web and mobile applications, and
              continuously expanding my technical skills through hands-on projects.
            </p>
            <p className="about-body about-stagger">
              Beyond academics, I actively contribute to the tech community as the{' '}
              <strong>Tech Lead (and former Social Lead) of FOSS Club CEV</strong>, a{' '}
              <strong>Tech Subteam Member at IEDC CEV</strong>, and a{' '}
              <strong>Volunteer at TinkerHub CEV</strong>. These roles have strengthened my
              leadership, collaboration, and problem-solving skills while allowing me to work with
              like-minded developers and organize impactful technical initiatives.
            </p>
            <p className="about-body about-stagger">
              I believe in learning by building, collaborating through open source, and creating
              technology that makes a meaningful impact.
            </p>

            <div className="about-facts about-stagger">
              {ABOUT_FACTS.map((fact) => {
                const Icon = FACT_ICONS[fact.icon];
                return (
                  <motion.div
                    key={fact.label}
                    whileHover={{ x: 4 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="fact"
                  >
                    <Icon />
                    <span>{fact.label}</span>
                  </motion.div>
                );
              })}
            </div>

            <div className="about-actions about-stagger">
              <Button
                variant="solid"
                href="/Sayanth_Resume.pdf"
                download="Sayanth_Resume.pdf"
                id="cvBtn"
                data-cursor-label="CV"
              >
                <Download /> Download CV
              </Button>
              <Button variant="ghost" href="#contact">
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
