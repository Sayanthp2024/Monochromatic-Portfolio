import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import inkPopSprite from '../assets/cloudeffect/Creating_clouds_for_popping_anim…_427525fc_2K(1).png';

gsap.registerPlugin(ScrollTrigger);

const SRC_W = 1080;
const SRC_H = 602;

const CLIPS = {
  small: { x: 6, y: 230, w: 120, h: 138 },
  medium: { x: 127, y: 182, w: 157, h: 212 },
  large: { x: 285, y: 38, w: 780, h: 526 },
};

const CURTAIN_PLUMES = [
  { id: 'plume-01', clip: CLIPS.large, style: { left: '-18%', width: '44%', bottom: '-34px' }, flip: false, fromY: 42, toY: -18, fromScale: 0.94, toScale: 1.08 },
  { id: 'plume-02', clip: CLIPS.medium, style: { left: '-6%', width: '22%', bottom: '-12px' }, flip: true, fromY: 34, toY: -24, fromScale: 0.9, toScale: 1.1 },
  { id: 'plume-03', clip: CLIPS.small, style: { left: '3%', width: '14%', bottom: '36px' }, flip: false, fromY: 62, toY: -38, fromScale: 0.84, toScale: 1.16 },
  { id: 'plume-04', clip: CLIPS.large, style: { left: '10%', width: '42%', bottom: '-28px' }, flip: true, fromY: 48, toY: -22, fromScale: 0.93, toScale: 1.09 },
  { id: 'plume-05', clip: CLIPS.medium, style: { left: '19%', width: '20%', bottom: '18px' }, flip: false, fromY: 56, toY: -34, fromScale: 0.88, toScale: 1.14 },
  { id: 'plume-06', clip: CLIPS.small, style: { left: '28%', width: '15%', bottom: '44px' }, flip: true, fromY: 68, toY: -42, fromScale: 0.82, toScale: 1.18 },
  { id: 'plume-07', clip: CLIPS.large, style: { left: '30%', width: '44%', bottom: '-36px' }, flip: false, fromY: 52, toY: -26, fromScale: 0.94, toScale: 1.1 },
  { id: 'plume-08', clip: CLIPS.medium, style: { left: '43%', width: '22%', bottom: '14px' }, flip: true, fromY: 60, toY: -36, fromScale: 0.88, toScale: 1.13 },
  { id: 'plume-09', clip: CLIPS.small, style: { left: '54%', width: '14%', bottom: '46px' }, flip: false, fromY: 70, toY: -40, fromScale: 0.84, toScale: 1.16 },
  { id: 'plume-10', clip: CLIPS.large, style: { right: '12%', width: '42%', bottom: '-30px' }, flip: false, fromY: 46, toY: -22, fromScale: 0.93, toScale: 1.08 },
  { id: 'plume-11', clip: CLIPS.medium, style: { right: '20%', width: '21%', bottom: '16px' }, flip: false, fromY: 58, toY: -34, fromScale: 0.88, toScale: 1.12 },
  { id: 'plume-12', clip: CLIPS.small, style: { right: '9%', width: '15%', bottom: '38px' }, flip: true, fromY: 64, toY: -38, fromScale: 0.82, toScale: 1.17 },
  { id: 'plume-13', clip: CLIPS.medium, style: { right: '-4%', width: '22%', bottom: '-14px' }, flip: true, fromY: 36, toY: -22, fromScale: 0.9, toScale: 1.1 },
  { id: 'plume-14', clip: CLIPS.large, style: { right: '-18%', width: '44%', bottom: '-34px' }, flip: true, fromY: 40, toY: -18, fromScale: 0.94, toScale: 1.08 },
];

function getSpriteStyle(clip) {
  return {
    width: `${((SRC_W / clip.w) * 100).toFixed(3)}%`,
    height: `${((SRC_H / clip.h) * 100).toFixed(3)}%`,
    left: `${((-clip.x / clip.w) * 100).toFixed(3)}%`,
    top: `${((-clip.y / clip.h) * 100).toFixed(3)}%`,
  };
}

export default function InkCurtainEdge({ isLoaded }) {
  const ridgeRef = useRef(null);

  useEffect(() => {
    const ridge = ridgeRef.current;
    if (!ridge || !isLoaded) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ridge,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: ridge,
            start: 'top bottom',
            end: 'top 70%',
            scrub: true,
          },
        }
      );

      const plumes = Array.from(ridge.querySelectorAll('.curtain-ink-plume'));
      plumes.forEach((plumeEl) => {
        const cfg = CURTAIN_PLUMES.find((item) => item.id === plumeEl.dataset.plumeId);
        if (!cfg) return;

        gsap.fromTo(
          plumeEl,
          { y: cfg.fromY, scale: cfg.fromScale },
          {
            y: cfg.toY,
            scale: cfg.toScale,
            ease: 'none',
            scrollTrigger: {
              trigger: ridge,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, ridgeRef);

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <div ref={ridgeRef} className="curtain-ink-ridge" aria-hidden="true">
      <div className="curtain-ink-wash" />
      {CURTAIN_PLUMES.map((plume) => (
        <div
          key={plume.id}
          data-plume-id={plume.id}
          className="curtain-ink-plume"
          style={plume.style}
        >
          <div
            className={`curtain-ink-plume-inner${plume.flip ? ' is-flipped' : ''}`}
            style={{ aspectRatio: `${plume.clip.w} / ${plume.clip.h}` }}
          >
            <img
              src={inkPopSprite}
              alt=""
              className="curtain-ink-plume-img"
              style={getSpriteStyle(plume.clip)}
              decoding="async"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
