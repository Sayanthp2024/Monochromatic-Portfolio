import { EXPERIENCE_ITEMS } from '../utils/portfolioData';
import SectionHeader from './SectionHeader';
import Timeline from './Timeline';

export default function Experience() {
  return (
    <section className="section" id="experience">
      <div className="wrap">
        <SectionHeader label="// 05 — Experience" title="My" emphasis="Journey" />
        <Timeline items={EXPERIENCE_ITEMS} variant="exp" />
      </div>
    </section>
  );
}

