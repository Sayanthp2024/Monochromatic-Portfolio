import {
  Atom,
  Braces,
  Code2,
  Cpu,
  Database,
  Film,
  GitBranch,
  Github,
  Laptop,
  Palette,
  PenTool,
  Terminal,
} from 'lucide-react';
import { TUNNEL_CATEGORIES } from './skillsData';

const ICONS = {
  code: Code2,
  palette: Palette,
  terminal: Terminal,
  atom: Atom,
  cpu: Cpu,
  braces: Braces,
  database: Database,
  git: GitBranch,
  github: Github,
  laptop: Laptop,
  film: Film,
  pentool: PenTool,
};

export default function TechnologyPanels({ progress }) {
  return (
    <div className="ict-panels-layer" aria-hidden="true">
      {TUNNEL_CATEGORIES.map((cat) => {
        const span = cat.endZ - cat.startZ;
        const localP = (progress - cat.startZ) / span;
        if (localP < -0.15 || localP > 1.15) return null;

        const clamped = Math.max(0, Math.min(1, localP));
        const opacity = Math.sin(clamped * Math.PI);

        return cat.skills.map((skill, idx) => {
          const Icon = ICONS[skill.icon] || Code2;
          const radius = 140 + clamped * 220;
          const angle = skill.angle + clamped * 0.28 + idx * 0.05;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius * 0.68;
          const scale = 0.72 + clamped * 0.52;
          const rotY = Math.cos(angle) * -14;

          return (
            <div
              key={`${cat.id}-${skill.name}`}
              className="ict-panel"
              style={{
                opacity: opacity.toFixed(3),
                transform: `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${rotY.toFixed(1)}deg)`,
              }}
            >
              <Icon className="ict-panel-icon" />
              <span className="ict-panel-name">{skill.name}</span>
            </div>
          );
        });
      })}
    </div>
  );
}
