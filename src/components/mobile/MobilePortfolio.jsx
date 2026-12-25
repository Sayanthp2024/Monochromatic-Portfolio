import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Briefcase, Cpu, FolderKanban, Home, Mail, Menu, Moon, Plus, Sun, User } from 'lucide-react';
import aboutPhoto from '../../assets/about-portrait.png';
import { SHOWCASE_PROJECTS } from '../../data/projectsData';
import { CONTACT_INFO, EDUCATION_ITEMS, EXPERIENCE_ITEMS, SOCIAL_LINKS } from '../../utils/portfolioData';
import { SKILL_CHAPTERS } from '../skills/skillsData';
import './MobilePortfolio.css';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { id: 'mp-hero', label: 'Home', Icon: Home },
  { id: 'mp-about', label: 'About', Icon: User },
  { id: 'mp-projects', label: 'Work', Icon: FolderKanban },
  { id: 'mp-skills', label: 'Skills', Icon: Cpu },
  { id: 'mp-experience', label: 'Journey', Icon: Briefcase },
  { id: 'mp-contact', label: 'Contact', Icon: Mail },
];

export default function MobilePortfolio() {
  const rootRef = useRef(null);
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('mp-hero');
  const [openSkill, setOpenSkill] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const sections = root.querySelectorAll('.mp-section');
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.45, y: 24, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleCardTouchMove = (e) => {
    const card = e.currentTarget;
    const touch = e.touches?.[0];
    if (!touch) return;
    const rect = card.getBoundingClientRect();
    const px = (touch.clientX - rect.left) / rect.width - 0.5;
    const py = (touch.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(700px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg)`;
  };

  const handleCardTouchEnd = (e) => {
    e.currentTarget.style.transform = '';
  };

  const scrollTo = (id) => {
    setActiveNav(id);
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rootRef} className={`mp-root${isDark ? ' is-dark' : ''}`}>
      {/* Header matching reference */}
      <header className="mp-header">
        <a
          href="#mp-hero"
          className="mp-brand"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('mp-hero');
          }}
        >
          SAYANTH P.
        </a>
        <div className="mp-header-actions">
          <button
            type="button"
            className="mp-icon-btn"
            aria-label="Open menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
          <button
            type="button"
            className="mp-theme-pill"
            aria-label="Toggle theme"
            onClick={() => setIsDark((v) => !v)}
          >
            <Moon size={13} />
            <Sun size={13} />
          </button>
        </div>
      </header>

      {/* Fullscreen Menu Drawer */}
      {menuOpen && (
        <div className="mp-drawer" role="dialog" aria-label="Mobile navigation">
          <button type="button" className="mp-drawer-close" onClick={() => setMenuOpen(false)}>
            Close
          </button>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mp-drawer-link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.id);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      {/* Hero with Cutout Portrait */}
      <section id="mp-hero" className="mp-hero">
        <div className="mp-portrait-frame">
          <img src={aboutPhoto} alt="Sayanth P" className="mp-portrait-img" />
        </div>
        <h1 className="mp-hero-name">SAYANTH P.</h1>
        <p className="mp-hero-role">Creative Developer &amp; UX Designer</p>
        <p className="mp-hero-bio">Crafting digital experiences with purpose and craft.</p>
        <div className="mp-cta-row">
          <button type="button" className="mp-btn-primary" onClick={() => scrollTo('mp-projects')}>
            View Projects <ArrowRight size={14} />
          </button>
          <button type="button" className="mp-btn-ghost" onClick={() => scrollTo('mp-contact')}>
            Get in Touch
          </button>
        </div>
      </section>

      {/* About Me Card */}
      <section id="mp-about" className="mp-section">
        <div className="mp-card">
          <h2 className="mp-card-title">About Me</h2>
          <p className="mp-card-desc">
            B.Tech Information Technology student, FOSS Club Tech Lead, IEDC Tech Sub-team member, and TinkerHub CEV
            volunteer. Passionate about full-stack engineering, AI, and expressive UI/UX design.
          </p>
          <div className="mp-chip-wrap">
            {['Coding', 'Drawing', 'Music', 'Reading', 'Travelling'].map((item) => (
              <span key={item} className="mp-chip">{item}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects Horizontal Row */}
      <section id="mp-projects" className="mp-section">
        <div className="mp-sec-head">
          <h2 className="mp-sec-title">Selected Projects</h2>
          <button type="button" className="mp-see-all" onClick={() => scrollTo('mp-projects')}>
            See All
          </button>
        </div>
        <div className="mp-swipe-row">
          {SHOWCASE_PROJECTS.map((proj, idx) => (
            <article
              key={proj.id || proj.name}
              className="mp-swipe-card"
              onTouchMove={handleCardTouchMove}
              onTouchEnd={handleCardTouchEnd}
            >
              <span className="mp-chip" style={{ marginBottom: '0.5rem', display: 'inline-block' }}>
                {proj.category || `0${idx + 1}`}
              </span>
              <h3 className="mp-card-title">{proj.name}</h3>
              <p className="mp-card-desc">{proj.description}</p>
              {proj.techStack?.length > 0 && (
                <div className="mp-chip-wrap">
                  {proj.techStack.slice(0, 3).map((tech) => (
                    <span key={tech} className="mp-chip">{tech}</span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Skills Accordion */}
      <section id="mp-skills" className="mp-section">
        <div className="mp-sec-head">
          <h2 className="mp-sec-title">Skills &amp; Craft</h2>
        </div>
        <div className="mp-skill-list">
          {SKILL_CHAPTERS.map((chap, idx) => {
            const isOpen = openSkill === idx;
            return (
              <div key={chap.id} className="mp-card">
                <button
                  type="button"
                  className="mp-skill-head"
                  onClick={() => setOpenSkill(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{chap.num} / {chap.title}</span>
                  <span>{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="mp-chip-wrap">
                    {chap.skills.map((skill) => (
                      <span key={skill} className="mp-chip">{skill}</span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Experience & Education */}
      <section id="mp-experience" className="mp-section">
        <div className="mp-sec-head">
          <h2 className="mp-sec-title">Journey &amp; Education</h2>
        </div>
        <div className="mp-skill-list">
          {EXPERIENCE_ITEMS.map((exp, idx) => (
            <article key={`${exp.title}-${idx}`} className="mp-card">
              <div style={{ fontSize: '0.7rem', color: 'var(--mp-muted)', marginBottom: '0.2rem' }}>
                {exp.subtitle} · {exp.date}
              </div>
              <h3 className="mp-card-title">{exp.title}</h3>
              <p className="mp-card-desc">{exp.description}</p>
            </article>
          ))}
          {EDUCATION_ITEMS.map((edu, idx) => (
            <article key={`${edu.title}-${idx}`} className="mp-card">
              <div style={{ fontSize: '0.7rem', color: 'var(--mp-muted)', marginBottom: '0.2rem' }}>
                {edu.subtitle} · {edu.date}
              </div>
              <h3 className="mp-card-title">{edu.title}</h3>
              <p className="mp-card-desc">{edu.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Let's Work Together */}
      <section id="mp-contact" className="mp-section">
        <div className="mp-card">
          <h2 className="mp-sec-title" style={{ marginBottom: '0.35rem' }}>Let&apos;s Work Together</h2>
          <p className="mp-card-desc">
            {CONTACT_INFO?.availability || 'Open to collaborations and building impactful digital products.'}
          </p>
          <form
            className="mp-form-grid"
            onSubmit={(e) => {
              e.preventDefault();
              if (CONTACT_INFO?.email) window.location.href = `mailto:${CONTACT_INFO.email}`;
            }}
          >
            <input className="mp-input" type="text" placeholder="Name *" required />
            <input className="mp-input" type="email" placeholder="Email *" required />
            <input className="mp-input mp-input-full" type="text" placeholder="Subject" />
            <button type="submit" className="mp-btn-primary mp-input-full" style={{ justifyContent: 'center' }}>
              Send Message
            </button>
          </form>
          <div className="mp-chip-wrap" style={{ marginTop: '0.85rem' }}>
            {SOCIAL_LINKS.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="mp-chip" style={{ textDecoration: 'none' }}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="mp-footer">© {new Date().getFullYear()} Sayanth P.</footer>

      <button type="button" className="mp-fab" aria-label="Quick contact" onClick={() => scrollTo('mp-contact')}>
        <Plus size={18} />
      </button>

      {/* Bottom Dock */}
      <nav className="mp-dock" aria-label="Quick section navigation">
        {NAV_ITEMS.slice(0, 5).map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            className={`mp-dock-btn ${activeNav === id ? 'is-active' : ''}`}
            onClick={() => scrollTo(id)}
          >
            <Icon size={14} strokeWidth={1.8} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
