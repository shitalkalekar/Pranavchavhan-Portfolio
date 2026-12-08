import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './ProjectCard.css';

export function ProjectCard({ project }) {
  const categoryName = project?.category?.name;

  return (
    <Link to={`/project/${project.slug}`} className="surface-card project-card">
      <div className="project-card__media">
        <img
          src={project.thumbnailUrl}
          alt={project.title}
          width={800}
          height={600}
          loading="lazy"
          className="project-card__img"
        />
        <div className="project-card__vignette" aria-hidden="true" />
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          {categoryName && <span className="project-card__tag">{categoryName}</span>}
          <ArrowUpRight size={17} className="project-card__arrow" aria-hidden="true" />
        </div>
        <h3 className="project-card__title">{project.title}</h3>
      </div>
    </Link>
  );
}
