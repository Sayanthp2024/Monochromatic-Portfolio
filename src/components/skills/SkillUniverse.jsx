import { useEffect, useRef, useState } from 'react';
import SkillOrbit from './SkillOrbit';
import { createSkillParticles, drawSkillParticles } from './SkillParticles';
import { SKILL_CATEGORIES } from './skillsData';

export default function SkillUniverse({ activeCategoryId, constellationExpanded }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTabletOrMobile = window.innerWidth < 960;
    const particles = createSkillParticles(isTabletOrMobile ? 22 : 48);
    let rafId = null;
    let time = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const render = () => {
      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;

      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        drawSkillParticles(ctx, particles, w, h);

        // Orbital rings
        SKILL_CATEGORIES.forEach((cat) => {
          const isActive = activeCategoryId === 'all' || activeCategoryId === cat.id;
          const rx = cat.orbitRadius * w * 0.42 * (constellationExpanded ? 1.12 : 1);
          const ry = cat.orbitRadius * h * 0.36 * (constellationExpanded ? 1.12 : 1);

          ctx.strokeStyle = isActive
            ? 'rgba(198, 255, 77, 0.48)'
            : 'rgba(242, 240, 234, 0.1)';
          ctx.lineWidth = isActive ? 1.4 : 1;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Central metallic chrome core
        const coreR = Math.min(w, h) * 0.085;
        const grad = ctx.createRadialGradient(
          cx - coreR * 0.3,
          cy - coreR * 0.3,
          coreR * 0.1,
          cx,
          cy,
          coreR
        );
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.45, '#7a7a7a');
        grad.addColorStop(0.85, '#1c1c1c');
        grad.addColorStop(1, 'rgba(198, 255, 77, 0.35)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
        ctx.fill();

        if (!prefersReducedMotion) {
          time += 0.015;
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [activeCategoryId, constellationExpanded]);

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768 || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setPointerOffset({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setPointerOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="skc-universe"
    >
      <canvas ref={canvasRef} className="skc-canvas" />
      <SkillOrbit
        activeCategoryId={activeCategoryId}
        constellationExpanded={constellationExpanded}
        pointerOffset={pointerOffset}
      />
    </div>
  );
}
