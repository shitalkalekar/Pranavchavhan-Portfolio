import './Loader.css';

export function Loader({ variant = 'inline', count = 8, label = 'Loading content...' }) {
  if (variant === 'cards') {
    return (
      <div className="skeleton-grid" role="status" aria-label={label}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-card__top">
              <span className="skeleton-line skeleton-line--xs" />
              <span className="skeleton-circle" />
            </div>
            <div className="skeleton-card__body">
              <span className="skeleton-line skeleton-line--md" />
              <span className="skeleton-line skeleton-line--full" />
              <span className="skeleton-line skeleton-line--lg" />
            </div>
          </div>
        ))}
        <span className="sr-only">{label}</span>
      </div>
    );
  }

  return (
    <div className="loader-inline" role="status" aria-label={label}>
      <span className="loader-inline__dot" />
      <span className="text-muted">{label}</span>
    </div>
  );
}
