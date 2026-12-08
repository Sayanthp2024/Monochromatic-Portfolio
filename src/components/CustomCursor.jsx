import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="button"], .project-row, .proj-btn, .top-btn, .c-detail, .btn-solid, .btn-ghost, .fact, .skill-col';

const TRAIL_COUNT = 16;

export default function CustomCursor() {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  const embersRef = useRef([]);
  const [cursorLabel, setCursorLabel] = useState('');

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return undefined;

    const dot = dotRef.current;
    const outline = outlineRef.current;
    if (!dot || !outline) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let mx = -120;
    let my = -120;
    let prevMx = -120;
    let prevMy = -120;
    let rx = -120;
    let ry = -120;
    let hasMoved = false;
    let rafId = null;

    const points = Array.from({ length: TRAIL_COUNT }, () => ({ x: -120, y: -120 }));

    const handleMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!hasMoved) {
        rx = mx;
        ry = my;
        prevMx = mx;
        prevMy = my;
        points.forEach((p) => {
          p.x = mx;
          p.y = my;
        });
        dot.style.opacity = '1';
        outline.style.opacity = '1';
        hasMoved = true;
      }
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    };

    const loop = (time) => {
      const speed = Math.min(Math.hypot(mx - prevMx, my - prevMy), 45);
      prevMx += (mx - prevMx) * 0.35;
      prevMy += (my - prevMy) * 0.35;

      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      outline.style.left = `${rx}px`;
      outline.style.top = `${ry}px`;

      if (!prefersReducedMotion && hasMoved) {
        let leaderX = mx;
        let leaderY = my;

        for (let i = 0; i < TRAIL_COUNT; i += 1) {
          const p = points[i];
          const ease = 0.42 - i * 0.012;
          p.x += (leaderX - p.x) * ease;
          p.y += (leaderY - p.y) * ease;

          const ember = embersRef.current[i];
          if (ember) {
            const progress = i / (TRAIL_COUNT - 1);
            const flicker = Math.sin(time * 0.018 + i * 0.9) * (0.4 + speed * 0.08);
            const offsetX = flicker * (1 - progress * 0.3);
            const offsetY = Math.cos(time * 0.015 + i * 1.1) * (0.35 + speed * 0.06);
            const scale = (1 - progress * 0.78) * (1 + speed * 0.012);
            const alpha = (1 - progress) * 0.82;

            ember.style.opacity = `${alpha.toFixed(3)}`;
            ember.style.transform = `translate3d(${(p.x + offsetX).toFixed(2)}px, ${(p.y + offsetY).toFixed(2)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
          }

          leaderX = p.x;
          leaderY = p.y;
        }
      }

      rafId = requestAnimationFrame(loop);
    };

    const isInteractive = (el) => !!(el && el.closest && el.closest(INTERACTIVE_SELECTOR));

    const handleMouseOver = (e) => {
      const labelEl = e.target?.closest?.('[data-cursor-label]');
      setCursorLabel(labelEl ? labelEl.getAttribute('data-cursor-label') || '' : '');

      if (isInteractive(e.target) || labelEl) {
        document.body.classList.add('hovering');
      }
    };

    const handleMouseOut = (e) => {
      const nextLabelEl = e.relatedTarget?.closest?.('[data-cursor-label]');
      setCursorLabel(nextLabelEl ? nextLabelEl.getAttribute('data-cursor-label') || '' : '');

      if (!isInteractive(e.relatedTarget) && !nextLabelEl) {
        document.body.classList.remove('hovering');
      }
    };

    const handleMouseLeave = () => {
      dot.style.opacity = '0';
      outline.style.opacity = '0';
      embersRef.current.forEach((ember) => {
        if (ember) ember.style.opacity = '0';
      });
      setCursorLabel('');
      document.body.classList.remove('hovering');
    };

    const handleMouseEnter = () => {
      if (hasMoved) {
        dot.style.opacity = '1';
        outline.style.opacity = '1';
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    rafId = requestAnimationFrame(loop);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.body.classList.remove('hovering');
    };
  }, []);

  return (
    <>
      {Array.from({ length: TRAIL_COUNT }).map((_, idx) => (
        <div
          key={`ember-${idx}`}
          ref={(el) => {
            embersRef.current[idx] = el;
          }}
          className="cursor-ember"
          aria-hidden="true"
        />
      ))}
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div
        ref={outlineRef}
        className={`cursor-outline ${cursorLabel ? 'has-label' : ''}`}
        aria-hidden="true"
      >
        <span className="cursor-label">{cursorLabel}</span>
      </div>
    </>
  );
}
