import './CategoryTabs.css';

export function CategoryTabs({ categories = [], activeCategory = '', onSelect }) {
  return (
    <div className="category-tabs-wrap">
      <div className="container">
        <div className="category-tabs" role="tablist" aria-label="Filter work by category">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === ''}
            className={`category-tab ${activeCategory === '' ? 'category-tab--active' : ''}`}
            onClick={() => onSelect('')}
          >
            All
          </button>

          {categories.map((cat) => {
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat._id || cat.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`category-tab ${isActive ? 'category-tab--active' : ''}`}
                onClick={() => onSelect(cat.slug)}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
