import { EDUCATION_ITEMS } from '../../utils/portfolioData';

export default function EducationMobile() {
  return (
    <div className="chr-mobile">
      {EDUCATION_ITEMS.map((item, idx) => (
        <article key={item.title} className="chr-mobile-card">
          <div className="chr-page-top">
            <span className="chr-chapter-num">Chapter 0{idx + 1}</span>
            <span className="chr-page-date">{item.date}</span>
          </div>
          <div className="chr-page-inst">{item.subtitle}</div>
          <h3 className="chr-page-title">{item.title}</h3>
          <p className="chr-page-desc">{item.description}</p>
          {item.tags?.length ? (
            <div className="chr-page-tags">
              {item.tags.map((tag) => (
                <span key={tag} className="chr-page-tag">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </article>
      ))}
      <p className="chr-mobile-closing">EVERY CHAPTER BUILDS A NEW VERSION OF ME.</p>
    </div>
  );
}
