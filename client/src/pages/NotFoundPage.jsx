import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <section className="container section not-found">
      <div className="not-found__card surface-card">
        <span className="eyebrow">Error 404</span>
        <h1 className="not-found__code">404</h1>
        <p className="not-found__text text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn btn-silver">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
