import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import './ProjectNav.css';

export function ProjectNav({ prev = null, next = null }) {
  if (!prev && !next) return null;

  return (
    <nav className="project-nav" aria-label="Adjacent projects">
      {prev ? (
        <Link to={`/project/${prev.slug}`} className="surface-card project-nav__card">
          <span className="project-nav__eyebrow">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Previous Project</span>
          </span>
          <span className="project-nav__title">{prev.title}</span>
        </Link>
      ) : (
        <div className="project-nav__placeholder" aria-hidden="true" />
      )}

      {next ? (
        <Link
          to={`/project/${next.slug}`}
          className="surface-card project-nav__card project-nav__card--next"
        >
          <span className="project-nav__eyebrow">
            <span>Next Project</span>
            <ArrowRight size={14} aria-hidden="true" />
          </span>
          <span className="project-nav__title">{next.title}</span>
        </Link>
      ) : (
        <div className="project-nav__placeholder" aria-hidden="true" />
      )}
    </nav>
  );
}
