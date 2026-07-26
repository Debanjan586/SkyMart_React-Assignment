import './CategoryNav.css';

export default function CategoryNav({ categories, active, onSelect }) {
  return (
    <nav className="category-nav">
      <div className="container category-nav-inner scroll-x">
        <button
          className={`category-pill ${active === 'all' ? 'active' : ''}`}
          onClick={() => onSelect('all')}
        >
          <span className="category-icon">🛍️</span> All
        </button>
        {categories.map((c) => (
          <button
            key={c.key}
            className={`category-pill ${active === c.key ? 'active' : ''}`}
            onClick={() => onSelect(c.key)}
          >
            <span className="category-icon">{c.icon}</span> {c.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
