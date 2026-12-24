import { EDUCATION_ITEMS } from '../../utils/portfolioData';

export default function BookScene({ cameraRef, bookRef, coverRef, pageRefs, portalRef }) {
  return (
    <>
      <div className="chr-floor" aria-hidden="true" />
      <div className="chr-book-stage">
        <div ref={cameraRef} className="chr-camera">
          <div ref={bookRef} className="chr-book">
            <div className="chr-book-back" aria-hidden="true" />
            <div className="chr-book-spine" aria-hidden="true" />
            <div className="chr-page-layers" aria-hidden="true" />

            <div ref={coverRef} className="chr-cover">
              <span className="chr-cover-emblem">VOLUME I — ACADEMIC RECORD</span>
              <h3 className="chr-cover-title">The Chronicles of Learning</h3>
            </div>

            {EDUCATION_ITEMS.map((item, idx) => (
              <article
                key={item.title}
                ref={(el) => {
                  pageRefs.current[idx] = el;
                }}
                className="chr-page"
                style={{ zIndex: EDUCATION_ITEMS.length - idx }}
              >
                <div>
                  <div className="chr-page-top">
                    <span className="chr-chapter-num">Chapter 0{idx + 1}</span>
                    <span className="chr-page-date">{item.date}</span>
                  </div>
                  <div className="chr-page-inst">{item.subtitle}</div>
                  <h3 className="chr-page-title">{item.title}</h3>
                  <p className="chr-page-desc">{item.description}</p>
                </div>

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
          </div>
        </div>
      </div>

      <div ref={portalRef} className="chr-portal" aria-hidden="true">
        <div className="chr-portal-door" />
        <p className="chr-portal-quote">EVERY CHAPTER BUILDS A NEW VERSION OF ME.</p>
      </div>
    </>
  );
}
