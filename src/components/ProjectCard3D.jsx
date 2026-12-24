import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';

export default function ProjectCard3D({ project }) {
  const cardRef = useRef(null);
  const [interactiveTilt, setInteractiveTilt] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)');
    const desktopQuery = window.matchMedia('(min-width: 768px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateMode = () => {
      setInteractiveTilt(finePointer.matches && desktopQuery.matches && !reducedMotion.matches);
    };

    updateMode();
    finePointer.addEventListener('change', updateMode);
    desktopQuery.addEventListener('change', updateMode);
    reducedMotion.addEventListener('change', updateMode);

    return () => {
      finePointer.removeEventListener('change', updateMode);
      desktopQuery.removeEventListener('change', updateMode);
      reducedMotion.removeEventListener('change', updateMode);
    };
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!interactiveTilt || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const maxTilt = window.innerWidth < 1024 ? 5 : 9;
      const rotateY = (px - 0.5) * maxTilt * 2;
      const rotateX = (0.5 - py) * maxTilt * 2;

      cardRef.current.style.setProperty('--ps3d-mx', `${(px * 100).toFixed(1)}%`);
      cardRef.current.style.setProperty('--ps3d-my', `${(py * 100).toFixed(1)}%`);
      cardRef.current.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
    },
    [interactiveTilt]
  );

  const handleMouseLeave = useCallback(() => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg) translateY(0px)';
  }, []);

  return (
    <div className="ps3d-card-wrap">
      <article
        ref={cardRef}
        tabIndex={0}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="ps3d-card"
        aria-label={`${project.name} — ${project.category}`}
      >
        <div className="ps3d-glare" aria-hidden="true" />

        <div>
          <div
            className="ps3d-preview"
            style={{ backgroundImage: project.accentGradient }}
          >
            <div className="ps3d-preview-grid" aria-hidden="true" />
            <span className="ps3d-preview-index">{project.index}</span>
            <span className="ps3d-preview-tag">{project.visualTag}</span>
          </div>

          <div className="ps3d-meta-row">
            <span className="ps3d-category">{project.category}</span>
            {project.featured ? <span className="ps3d-badge">Featured</span> : null}
          </div>

          <h3 className="ps3d-title">{project.name}</h3>
          <p className="ps3d-desc">{project.description}</p>

          <div className="ps3d-stack">
            {project.techStack.map((tech) => (
              <span key={tech} className="ps3d-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="ps3d-footer">
          <div className="ps3d-links">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ps3d-link-btn"
                aria-label={`${project.name} GitHub`}
              >
                <Github />
                <span>Code</span>
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ps3d-link-btn"
                aria-label={`${project.name} Live Demo`}
              >
                <ExternalLink />
                <span>Live</span>
              </a>
            ) : null}
          </div>

          <span className="ps3d-explore" aria-hidden="true">
            <span>Explore</span>
            <ArrowUpRight className="ps3d-explore-arrow" />
          </span>
        </div>
      </article>
    </div>
  );
}
