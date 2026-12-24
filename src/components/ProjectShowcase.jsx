import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOWCASE_PROJECTS } from '../data/projectsData';
import ProjectCard3D from './ProjectCard3D';
import './ProjectShowcase.css';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectShowcase() {
  const showcaseRef = useRef(null);

  useEffect(() => {
    const container = showcaseRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const cards = container.querySelectorAll('.ps3d-card-wrap');
      if (cards.length) {
        gsap.fromTo(
          cards,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: container,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, showcaseRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={showcaseRef} className="ps3d-showcase">
      <div className="ps3d-header">
        <div>
          <div className="ps3d-kicker">// Featured 3D Showcase</div>
          <h3 className="ps3d-heading">Interactive Case Studies</h3>
        </div>
        <p className="ps3d-subheading">
          Cinematic 3D-tilting project cards built for depth, clarity, and responsive interaction.
        </p>
      </div>

      <div className="ps3d-grid">
        {SHOWCASE_PROJECTS.map((project) => (
          <ProjectCard3D key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
