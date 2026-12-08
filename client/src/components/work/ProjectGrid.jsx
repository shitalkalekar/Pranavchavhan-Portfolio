import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { Reveal } from '../common/Reveal.jsx';
import { ProjectCard } from './ProjectCard.jsx';
import './ProjectGrid.css';

export function ProjectGrid({
  projects,
  loading = false,
  error = null,
  onRetry,
  skeletonCount = 6,
  emptyMessage = 'No projects available right now.',
  animateFilterKey = null,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (loading) {
    return (
      <div className="project-grid" role="status" aria-label="Loading projects">
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <div key={index} className="project-skeleton">
            <div className="project-skeleton__media" />
            <div className="project-skeleton__body">
              <span className="skeleton-line skeleton-line--xs" style={{ width: '5.5rem' }} />
              <span className="skeleton-line skeleton-line--lg" />
            </div>
          </div>
        ))}
        <span className="sr-only">Loading projects...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="surface-card project-grid-error" role="alert">
        <AlertCircle size={22} aria-hidden="true" />
        <div>
          <h3 className="project-grid-error__title">Unable to load projects</h3>
          <p className="text-muted">{error}</p>
        </div>
        {onRetry && (
          <button type="button" className="btn btn-ghost" onClick={onRetry}>
            <RefreshCw size={15} aria-hidden="true" />
            <span>Try Again</span>
          </button>
        )}
      </div>
    );
  }

  if (!Array.isArray(projects) || projects.length === 0) {
    if (animateFilterKey !== null) {
      return (
        <AnimatePresence mode="wait">
          <motion.div
            key={`empty-${animateFilterKey}`}
            className="surface-card project-grid-empty"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <p className="text-muted">{emptyMessage}</p>
          </motion.div>
        </AnimatePresence>
      );
    }

    return (
      <div className="surface-card project-grid-empty">
        <p className="text-muted">{emptyMessage}</p>
      </div>
    );
  }

  if (animateFilterKey !== null) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={animateFilterKey}
          className="project-grid"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          {projects.map((project) => (
            <ProjectCard key={project._id || project.slug} project={project} />
          ))}
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <Reveal key={project._id || project.slug} delay={Math.min(index * 0.06, 0.3)}>
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </div>
  );
}
