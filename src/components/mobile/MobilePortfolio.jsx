import { useState } from 'react';
import aboutPhoto from '../../assets/about-me.png';
import './MobilePortfolio.css';

const NAV_ITEMS = [
  { id: 'mp-hero', label: 'Home' },
  { id: 'mp-about', label: 'About' },
  { id: 'mp-skills', label: 'Skills' },
  { id: 'mp-experience', label: 'Journey' },
  { id: 'mp-projects', label: 'Work' },
  { id: 'mp-contact', label: 'Contact' },
];

const DIMENSIONS = [
  { num: '01', title: 'Technology', desc: 'Full-stack web development, AI integration, and scalable digital systems.' },
  { num: '02', title: 'Creativity', desc: 'UI/UX design, visual storytelling, drawing, and motion-driven interfaces.' },
  { num: '03', title: 'Community', desc: 'FOSS Club Tech Lead, IEDC Tech Sub-team, and TinkerHub CEV Volunteer.' },
  { num: '04', title: 'Exploration', desc: 'Music, reading, travelling, and discovering new perspectives.' },
  { num: '05', title: 'Values', desc: 'Curiosity, collaboration, innovation, and continuous learning.' },
];

const SKILL_CHAPTERS = [
  { title: '01 / Development', items: ['C', 'Python', 'JavaScript', 'HTML5', 'CSS3', 'React.js', 'Node.js', 'Flutter', 'Dart'] },
  { title: '02 / AI & Intelligence', items: ['Machine Learning', 'Generative AI', 'LLM Integration', 'Prompt Engineering', 'RAG Fundamentals'] },
  { title: '03 / Backend & Database', items: ['MongoDB', 'MySQL', 'Supabase', 'Express.js', 'REST APIs', 'Database Design'] },
  { title: '04 / Tools & Ecosystem', items: ['Git', 'GitHub', 'VS Code', 'Linux', 'Ubuntu', 'Kali Linux', 'Docker', 'AWS'] },
  { title: '05 / Creative Studio', items: ['UI/UX Design', 'Web Design', 'Video Editing', 'Graphic Design', 'Visual Storytelling'] },
  { title: '06 / Leadership', items: ['Team Leadership', 'Event Management', 'Public Speaking', 'Community Building', 'Communication'] },
];

const EXPERIENCE = [
  { role: 'Tech Lead', org: 'FOSS Club', period: 'Present', desc: 'Leading open-source initiatives, technical workshops, and developer community events.' },
  { role: 'Tech Sub-team Member', org: 'IEDC', period: 'Active', desc: 'Supporting innovation, entrepreneurship, and technical product building on campus.' },
  { role: 'Campus Volunteer', org: 'TinkerHub CEV', period: 'Active', desc: 'Facilitating peer-to-peer learning, hackathons, and hands-on tech sessions.' },
];

const PROJECTS = [
  {
    num: '01',
    title: 'Priyadarshini Tea Estate Management',
    stack: ['React', 'Node.js', 'PostgreSQL', 'Supabase', 'PDF Export'],
    desc: 'Web-based data entry and reporting platform digitizing daily production, sales, banking, and receivable records.',
  },
  {
    num: '02',
    title: 'RestSnap — Ticketing Platform',
    stack: ['Next.js', 'Supabase', 'TypeScript', 'REST APIs'],
    desc: 'Event ticketing and management platform streamlining booking for users and organization for creators.',
  },
  {
    num: '03',
    title: 'Healink — Patient Monitoring',
    stack: ['WebSockets', 'Real-Time Data', 'HealthTech', 'UI/UX'],
    desc: 'Real-time patient monitoring web application providing healthcare professionals with instant health metric updates.',
    url: 'https://github.com/Sayanthp2024/healink',
  },
  {
    num: '04',
    title: 'Sentiment Analysis on Reviews',
    stack: ['Python', 'Machine Learning', 'NLP', 'Data Analysis'],
    desc: 'Machine learning project applying NLP techniques to classify restaurant customer reviews and satisfaction levels.',
  },
];

export default function MobilePortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('mp-hero');
  const [openSkill, setOpenSkill] = useState(0);
  const [inkPos, setInkPos] = useState({ x: 50, y: 35 });

  const scrollTo = (id) => {
    setActiveNav(id);
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTouchMove = (e) => {
    const touch = e.touches?.[0];
    if (!touch) return;
    const x = Math.round((touch.clientX / window.innerWidth) * 100);
    const y = Math.round((touch.clientY / window.innerHeight) * 100);
    setInkPos({ x, y });
  };

  return (
    <div className="mp-root">
      {/* Compact Header */}
      <header className="mp-header">
        <a href="#mp-hero" className="mp-brand" onClick={(e) => { e.preventDefault(); scrollTo('mp-hero'); }}>
          SAYANTH P.
        </a>
        <button type="button" className="mp-menu-btn" onClick={() => setMenuOpen(true)}>
          Menu
        </button>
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

      {/* Mobile Hero with Touch-Reactive Ink */}
      <section id="mp-hero" className="mp-hero" onTouchMove={handleTouchMove}>
        <div
          className="mp-hero-ink"
          style={{
            background: `radial-gradient(circle at ${inkPos.x}% ${inkPos.y}%, rgba(229,229,229,0.16) 0%, rgba(192,192,192,0.05) 38%, transparent 70%)`,
          }}
        />
        <p className="mp-kicker">PORTFOLIO / 2026</p>
        <h1 className="mp-hero-name">SAYANTH P.</h1>
        <p className="mp-hero-role">Developer × Designer</p>
        <p className="mp-hero-bio">
          Building fast, scalable, and expressive digital experiences with clean engineering and cinematic interfaces.
        </p>
        <div className="mp-cta-row">
          <button type="button" className="mp-btn-primary" onClick={() => scrollTo('mp-projects')}>
            Explore Work
          </button>
          <button type="button" className="mp-btn-ghost" onClick={() => scrollTo('mp-contact')}>
            Get in Touch
          </button>
        </div>
      </section>

      {/* Mobile About — Swipeable Identity Cards */}
      <section id="mp-about" className="mp-section">
        <p className="mp-kicker">01 / DIGITAL IDENTITY</p>
        <h2 className="mp-heading">About Me</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
          <img
            src={aboutPhoto}
            alt="Sayanth P"
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '1px solid rgba(192, 192, 192, 0.35)',
              flexShrink: 0,
            }}
          />
          <p className="mp-card-desc" style={{ margin: 0 }}>
            Building fast, scalable, and expressive digital experiences with curiosity and craft.
          </p>
        </div>
        <div className="mp-swipe-row" aria-label="Identity dimensions">
          {DIMENSIONS.map((d) => (
            <article key={d.num} className="mp-swipe-card">
              <span className="mp-card-num">{d.num}</span>
              <h3 className="mp-card-title">{d.title}</h3>
              <p className="mp-card-desc">{d.desc}</p>
            </article>
          ))}
        </div>
        <div className="mp-chip-wrap">
          {['Coding', 'Drawing', 'Music', 'Reading', 'Travelling'].map((item) => (
            <span key={item} className="mp-chip">{item}</span>
          ))}
        </div>
      </section>

      {/* Mobile Skills — Expandable Chapters */}
      <section id="mp-skills" className="mp-section">
        <p className="mp-kicker">02 / CAPABILITIES</p>
        <h2 className="mp-heading">Skills &amp; Craft</h2>
        <div className="mp-skill-list">
          {SKILL_CHAPTERS.map((chap, idx) => {
            const isOpen = openSkill === idx;
            return (
              <div key={chap.title} className="mp-skill-item">
                <button
                  type="button"
                  className="mp-skill-head"
                  onClick={() => setOpenSkill(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{chap.title}</span>
                  <span>{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="mp-chip-wrap">
                    {chap.items.map((skill) => (
                      <span key={skill} className="mp-chip">{skill}</span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Mobile Experience & Education — Vertical Timeline */}
      <section id="mp-experience" className="mp-section">
        <p className="mp-kicker">03 / JOURNEY &amp; EDUCATION</p>
        <h2 className="mp-heading">The Chronicles</h2>
        <div className="mp-timeline">
          {EXPERIENCE.map((exp) => (
            <article key={exp.org} className="mp-tl-item">
              <span className="mp-tl-dot" aria-hidden="true" />
              <div className="mp-tl-meta">{exp.org} · {exp.period}</div>
              <h3 className="mp-card-title">{exp.role}</h3>
              <p className="mp-card-desc">{exp.desc}</p>
            </article>
          ))}
          <article className="mp-tl-item">
            <span className="mp-tl-dot" aria-hidden="true" />
            <div className="mp-tl-meta">College of Engineering Vadakara · 2023 – 2027</div>
            <h3 className="mp-card-title">B.Tech in Information Technology</h3>
            <p className="mp-card-desc">CGPA: 8.7+ · Currently Pursuing</p>
          </article>
        </div>
      </section>

      {/* Mobile Projects — Swipeable Cards */}
      <section id="mp-projects" className="mp-section">
        <p className="mp-kicker">04 / SELECTED WORKS</p>
        <h2 className="mp-heading">Projects</h2>
        <div className="mp-swipe-row" aria-label="Selected projects">
          {PROJECTS.map((proj) => (
            <article key={proj.num} className="mp-swipe-card">
              <span className="mp-card-num">{proj.num}</span>
              <h3 className="mp-card-title">{proj.title}</h3>
              <p className="mp-card-desc">{proj.desc}</p>
              <div className="mp-chip-wrap">
                {proj.stack.map((tech) => (
                  <span key={tech} className="mp-chip">{tech}</span>
                ))}
              </div>
              {proj.url && (
                <div style={{ marginTop: '0.9rem' }}>
                  <a href={proj.url} target="_blank" rel="noreferrer" className="mp-btn-ghost" style={{ display: 'inline-block', padding: '0.45rem 0.9rem', fontSize: '0.75rem' }}>
                    View GitHub
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Mobile Contact */}
      <section id="mp-contact" className="mp-section">
        <p className="mp-kicker">05 / CONNECT</p>
        <h2 className="mp-heading">Let&apos;s Build Together</h2>
        <div className="mp-contact-card">
          <p className="mp-card-desc" style={{ marginBottom: '1.1rem' }}>
            Open to collaborations, open-source initiatives, and building impactful digital products.
          </p>
          <div className="mp-cta-row">
            <a href="https://github.com/Sayanthp2024" target="_blank" rel="noreferrer" className="mp-btn-primary">
              GitHub
            </a>
            <a href="mailto:sayanthp2024@gmail.com" className="mp-btn-ghost">
              Email Me
            </a>
          </div>
        </div>
      </section>

      <footer className="mp-footer">© {new Date().getFullYear()} Sayanth P. · Mobile Experience</footer>

      {/* Bottom Thumb Dock */}
      <nav className="mp-dock" aria-label="Quick section navigation">
        {NAV_ITEMS.slice(0, 5).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mp-dock-btn ${activeNav === item.id ? 'is-active' : ''}`}
            onClick={() => scrollTo(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
