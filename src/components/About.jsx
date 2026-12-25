import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';
import aboutPhoto from '../assets/about-portrait-pc.png';
import Button from './Button';
import './AboutIdentity.css';

gsap.registerPlugin(ScrollTrigger);

const IDENTITY_PANELS = [
  {
    id: 'identity',
    num: '01 — MY IDENTITY',
    title: 'Developer & Tech Enthusiast',
    summary:
      'Third-year B.Tech Information Technology student building innovative, user-centric web and mobile applications.',
    detail: 'Kannur, Kerala • B.Tech Information Technology',
  },
  {
    id: 'interests',
    num: '02 — MY INTERESTS',
    title: 'Beyond the Screen',
    summary: 'Coding, drawing, reading, music and travelling.',
    detail: 'Creative exploration & continuous inspiration',
  },
  {
    id: 'values',
    num: '03 — MY VALUES',
    title: 'How I Build',
    summary: 'Innovation, curiosity, teamwork, collaboration and continuous learning.',
    detail: 'Learning by building • Open-source mindset',
  },
  {
    id: 'journey',
    num: '04 — MY JOURNEY',
    title: 'Community & Leadership',
    summary: 'FOSS Club Tech Lead, IEDC Tech Sub-team member and TinkerHub CEV volunteer.',
    detail: 'Mentoring peers & organizing technical initiatives',
  },
  {
    id: 'next',
    num: "05 — WHAT'S NEXT",
    title: 'Future Focus',
    summary: 'React development, AI, application development and emerging technologies.',
    detail: 'Building impactful software experiences',
  },
];

export default function About() {
  const sectionRef = useRef(null);
  const profileRef = useRef(null);
  const [openId, setOpenId] = useState('identity');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const items = section.querySelectorAll('.aid-reveal');
      gsap.fromTo(
        items,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleProfileMove = (e) => {
    if (window.innerWidth < 768 || !profileRef.current) return;
    const rect = profileRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    profileRef.current.style.transform = `rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
  };

  const handleProfileLeave = () => {
    if (!profileRef.current) return;
    profileRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section ref={sectionRef} className="aid-sec" id="about">
      <div className="wrap">
        <div className="aid-header aid-reveal">
          <div className="sec-label">// 01 — About Me</div>
          <h2 className="sec-title">
            The Mind
            <br />
            <em>Behind the Code</em>
          </h2>
        </div>

        <div className="aid-layout">
          <div
            ref={profileRef}
            onMouseMove={handleProfileMove}
            onMouseLeave={handleProfileLeave}
            className="aid-profile-card aid-reveal"
          >
            <div className="aid-photo-frame">
              <img src={aboutPhoto} alt="Sayanth P" className="aid-photo" />
            </div>
            <h3 className="aid-name">SAYANTH P.</h3>
            <p className="aid-role">Developer / Designer</p>
            <p className="aid-intro">
              Building fast, scalable, and expressive digital experiences with curiosity and craft.
            </p>
            <div className="aid-actions">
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

          <div className="aid-panels">
            {IDENTITY_PANELS.map((panel) => {
              const isOpen = openId === panel.id;
              return (
                <div
                  key={panel.id}
                  className={`aid-panel aid-reveal ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="aid-panel-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : panel.id)}
                  >
                    <span className="aid-panel-num">{panel.num}</span>
                    <h4 className="aid-panel-title">{panel.title}</h4>
                    <p className="aid-panel-summary">{panel.summary}</p>
                    {isOpen ? <div className="aid-panel-detail">{panel.detail}</div> : null}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
