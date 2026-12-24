import { TUNNEL_CATEGORIES } from './skillsData';

export default function SkillsOverlay({ progress }) {
  const activeCat =
    TUNNEL_CATEGORIES.find((cat) => progress >= cat.startZ && progress < cat.endZ) ||
    (progress >= 0.9 ? TUNNEL_CATEGORIES[TUNNEL_CATEGORIES.length - 1] : TUNNEL_CATEGORIES[0]);

  return (
    <div className="ict-overlay">
      <div className="ict-top-bar">
        <span className="ict-kicker">// 03 — Chrome Ring Tunnel</span>
        <div className="ict-progress-track" aria-hidden="true">
          <div
            className="ict-progress-fill"
            style={{ transform: `scaleX(${Math.max(0.04, progress).toFixed(3)})` }}
          />
        </div>
      </div>

      <div className="ict-cat-banner" aria-live="polite">
        <span className="ict-cat-num">{activeCat.num} / 03</span>
        <h2 className="ict-cat-title">{activeCat.title}</h2>
      </div>

      <div />
    </div>
  );
}
