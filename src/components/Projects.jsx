import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../utils/portfolioData';
import { getLenisInstance } from '../utils/scroll';
import Button from './Button';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const dividers = listRef.current?.querySelectorAll('.proj-divider');
      const rows = listRef.current?.querySelectorAll('.project-row-reveal');

      if (dividers?.length) {
        gsap.fromTo(
          dividers,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (rows?.length) {
        gsap.fromTo(
          rows,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const lenis = getLenisInstance();
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      lenis?.stop();
      window.addEventListener('keydown', handleKeyDown);
    } else {
      lenis?.start();
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      lenis?.start();
    };
  }, [selectedProject]);

  const handleLiveClick = (e, project) => {
    e.stopPropagation();
    if (!project.liveUrl || project.liveUrl === '#') {
      e.preventDefault();
      setSelectedProject(project);
    }
  };

  return (
    <section ref={sectionRef} className="section section-dark" id="projects">
      <div className="wrap">
        <SectionHeader label="// 04 — Projects" title="Selected" emphasis="Works" />

        <div ref={listRef} className="projects-list">
          {PROJECTS.map((project) => (
            <div key={project.num}>
              <div className="proj-divider" aria-hidden="true" />
              <div className="project-row-reveal">
                <motion.article
                  whileHover={{ x: 8 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  onClick={() => setSelectedProject(project)}
                  data-cursor-label="VIEW"
                  className="project-row cursor-pointer"
                >
                  <div className="proj-num">{project.num}</div>

                  <div className="proj-info">
                    <div className="proj-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <div className="proj-links">
                    <motion.a
                      href={project.liveUrl}
                      target={project.liveUrl !== '#' ? '_blank' : undefined}
                      rel={project.liveUrl !== '#' ? 'noopener noreferrer' : undefined}
                      onClick={(e) => handleLiveClick(e, project)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      className="proj-btn"
                      title="Project Details & Live Preview"
                      aria-label={`View ${project.title} details`}
                    >
                      <ExternalLink />
                    </motion.a>
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      className="proj-btn"
                      title="GitHub"
                      aria-label={`${project.title} on GitHub`}
                    >
                      <Github />
                    </motion.a>
                  </div>
                </motion.article>
              </div>
            </div>
          ))}
          <div className="proj-divider" aria-hidden="true" />
        </div>

        <div className="proj-cta">
          <Button
            variant="ghost"
            href="https://github.com/Sayanthp2024"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github /> View All on GitHub <ArrowRight />
          </Button>
        </div>
      </div>

      {/* Project Overview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-[#111] border border-white/15 p-7 md:p-9 relative"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-9 h-9 border border-white/15 flex items-center justify-center text-white/60 hover:text-white hover:border-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="font-mono text-xs uppercase tracking-[0.15em] text-white/45 mb-2">
                // Project {selectedProject.num}
              </div>
              <h3 id="project-modal-title" className="text-2xl font-bold text-white mb-4 pr-8">
                {selectedProject.title}
              </h3>

              <div className="flex flex-wrap gap-2 mb-5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.7rem] font-mono px-2.5 py-1 border border-white/10 text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm text-white/65 leading-relaxed mb-5">
                {selectedProject.description}
              </p>

              {selectedProject.highlights?.length > 0 && (
                <div className="border-t border-white/10 pt-5 mb-6">
                  <div className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-white/45 mb-3">
                    Key Highlights
                  </div>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="text-sm text-white/75 flex items-start gap-2.5">
                        <span className="text-white/40 mt-1 text-xs">◆</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="solid"
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github /> Open Repository
                </Button>
                <Button variant="ghost" onClick={() => setSelectedProject(null)}>
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
