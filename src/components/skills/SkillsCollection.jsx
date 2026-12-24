import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CURATED_SKILLS } from './skillsData';
import './SkillsCollection.css';

export default function SkillsCollection() {
  const [openId, setOpenId] = useState('development');

  return (
    <section className="skl-sec" id="skills">
      <div className="wrap">
        <div className="skl-header">
          <div>
            <div className="skl-kicker">SKILLS / 06</div>
            <h2 className="skl-title">WHAT I BRING</h2>
          </div>
          <p className="skl-sub">Beyond just writing code.</p>
        </div>

        <div className="skl-grid">
          {CURATED_SKILLS.map((cat) => {
            const isOpen = openId === cat.id;
            return (
              <div key={cat.id} className={`skl-card ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="skl-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : cat.id)}
                >
                  <div>
                    <span className="skl-num">{cat.num}</span>
                    <h3 className="skl-cat-title">{cat.title}</h3>
                    <p className="skl-tagline">{cat.tagline}</p>
                  </div>
                  <ChevronDown className="skl-chevron" aria-hidden="true" />
                </button>

                {isOpen ? (
                  <div className="skl-chips">
                    {cat.skills.map((skill) => (
                      <span key={skill.name} className="skl-chip">
                        <span>{skill.name}</span>
                        {skill.level ? <span className="skl-level">{skill.level}</span> : null}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className="skl-footer-tag">SAYANTH P. / SKILLS &amp; EXPERTISE</div>
      </div>
    </section>
  );
}
