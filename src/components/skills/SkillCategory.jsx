export default function SkillCategory({ category, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(category.id)}
      className={`skc-cat-card text-left w-full ${isActive ? 'is-active' : ''}`}
      aria-pressed={isActive}
    >
      <div className="skc-cat-head">
        <span className="skc-cat-num">{category.index}</span>
        <h3 className="skc-cat-title">{category.title}</h3>
      </div>
      <p className="skc-cat-desc">{category.description}</p>
      <div className="skc-cat-pills">
        {category.skills.map((skill) => (
          <span key={skill} className="skc-cat-pill">
            {skill}
          </span>
        ))}
      </div>
    </button>
  );
}
