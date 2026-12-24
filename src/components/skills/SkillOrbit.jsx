import { SKILL_CATEGORIES } from './skillsData';

export default function SkillOrbit({ activeCategoryId, constellationExpanded, pointerOffset }) {
  return (
    <div className="skc-orbit-layer" aria-hidden="true">
      {SKILL_CATEGORIES.map((cat, catIdx) =>
        cat.skills.map((skill, skillIdx) => {
          const total = cat.skills.length;
          const angle = (skillIdx / total) * Math.PI * 2 + catIdx * 0.75;
          const radiusScale = constellationExpanded ? 1.12 : 1;
          const rx = cat.orbitRadius * 42 * radiusScale;
          const ry = cat.orbitRadius * 36 * radiusScale;

          const px = 50 + Math.cos(angle) * rx + pointerOffset.x * (catIdx + 1) * 1.4;
          const py = 50 + Math.sin(angle) * ry + pointerOffset.y * (catIdx + 1) * 1.4;

          const isActive = activeCategoryId === 'all' || activeCategoryId === cat.id;

          return (
            <span
              key={`${cat.id}-${skill}`}
              className={`skc-node ${isActive ? 'is-active' : 'is-dimmed'}`}
              style={{
                left: `${px.toFixed(2)}%`,
                top: `${py.toFixed(2)}%`,
                transform: `translate(-50%, -50%) scale(${isActive ? 1.08 : 0.92})`,
              }}
            >
              {skill}
            </span>
          );
        })
      )}
    </div>
  );
}
