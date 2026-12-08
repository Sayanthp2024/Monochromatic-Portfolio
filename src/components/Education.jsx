import { EDUCATION_ITEMS } from '../utils/portfolioData';
import SectionHeader from './SectionHeader';
import Timeline from './Timeline';

export default function Education() {
  return (
    <section className="section section-dark" id="education">
      <div className="wrap">
        <SectionHeader label="// 02 — Education" title="Academic" emphasis="Background" />
        <Timeline items={EDUCATION_ITEMS} variant="edu" />
      </div>
    </section>
  );
}

