import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, Expand, RefreshCw } from 'lucide-react';
import { useFetch } from '../hooks/useFetch.js';
import { PROJECT_DETAIL_CONTENT } from '../data/siteContent.js';
import { Reveal } from '../components/common/Reveal.jsx';
import { VideoPlayer } from '../components/common/VideoPlayer.jsx';
import { Lightbox } from '../components/common/Lightbox.jsx';
import { ProjectNav } from '../components/work/ProjectNav.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';
import './ProjectDetailPage.css';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const {
    data: project,
    loading,
    error,
    errorStatus,
    refetch,
  } = useFetch(slug ? `/projects/${encodeURIComponent(slug)}` : null);

  const galleryImages = useMemo(() => {
    if (!project || !Array.isArray(project.gallery)) return [];
    return project.gallery.filter(Boolean);
  }, [project]);

  const lightboxImages = useMemo(() => {
    if (!project) return [];
    const items = [];
    if (project.mediaType !== 'video') {
      const mainSrc = project.mediaUrl || project.thumbnailUrl;
      if (mainSrc) {
        items.push({ src: mainSrc, alt: project.title });
      }
    }
    galleryImages.forEach((url, index) => {
      items.push({
        src: url,
        alt: `${project.title} — Frame ${String(index + 1).padStart(2, '0')}`,
      });
    });
    return items;
  }, [project, galleryImages]);

  if (!loading && errorStatus === 404) {
    return <NotFoundPage />;
  }

  if (loading) {
    return (
      <section className="container section project-detail-skeleton" role="status" aria-label="Loading project">
        <span className="skeleton-line" style={{ width: '8rem' }} />
        <div className="project-detail-skeleton__media" />
        <div className="project-detail-skeleton__info">
          <span className="skeleton-line skeleton-line--md" />
          <span className="skeleton-line skeleton-line--full" />
          <span className="skeleton-line skeleton-line--lg" />
        </div>
        <span className="sr-only">Loading project...</span>
      </section>
    );
  }

  if (error || !project) {
    return (
      <section className="container section">
        <div className="surface-card project-detail-error" role="alert">
          <AlertCircle size={24} aria-hidden="true" />
          <div>
            <h1 className="project-detail-error__title">Unable to load project</h1>
            <p className="text-muted">{error || 'Please try again.'}</p>
          </div>
          <div className="project-detail-error__actions">
            <button type="button" className="btn btn-ghost" onClick={refetch}>
              <RefreshCw size={15} aria-hidden="true" />
              <span>Try Again</span>
            </button>
            <Link to="/work" className="btn btn-silver">
              <span>Back to Work</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const mainImageSrc = project.mediaUrl || project.thumbnailUrl;
  const galleryStartIndex = project.mediaType === 'video' ? 0 : 1;

  return (
    <article className="project-detail">
      <section className="container project-detail__top">
        <Reveal>
          <Link
            to={project.category?.slug ? `/work/${project.category.slug}` : '/work'}
            className="project-detail__back"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>
              {project.category?.name
                ? `Back to ${project.category.name}`
                : PROJECT_DETAIL_CONTENT.backLabel}
            </span>
          </Link>
        </Reveal>

        <div className="project-detail__layout">
          {/* Media Stage */}
          <Reveal delay={0.05} className="project-detail__media-col">
            {project.mediaType === 'video' ? (
              <VideoPlayer
                src={project.mediaUrl}
                poster={project.thumbnailUrl}
                title={project.title}
              />
            ) : (
              <button
                type="button"
                className="project-detail__image-btn"
                aria-label={`View ${project.title} full screen`}
                onClick={() => setLightboxIndex(0)}
              >
                <img
                  src={mainImageSrc}
                  alt={project.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="project-detail__image"
                />
                <span className="project-detail__expand">
                  <Expand size={15} aria-hidden="true" />
                  <span>Expand</span>
                </span>
              </button>
            )}
          </Reveal>

          {/* Info Panel */}
          <Reveal delay={0.1} className="project-detail__info surface-card">
            {project.category?.slug && (
              <Link
                to={`/work/${project.category.slug}`}
                className="project-detail__category-tag"
              >
                {project.category.name}
              </Link>
            )}

            <h1 className="project-detail__title">{project.title}</h1>

            <dl className="project-detail__meta">
              {project.year && (
                <div className="project-detail__meta-row">
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
              )}
              {project.client && (
                <div className="project-detail__meta-row">
                  <dt>Client</dt>
                  <dd>{project.client}</dd>
                </div>
              )}
            </dl>

            {project.description && (
              <p className="project-detail__description text-muted">{project.description}</p>
            )}
          </Reveal>
        </div>
      </section>

      {/* Gallery */}
      {galleryImages.length > 0 && (
        <section className="container section project-detail__gallery-section">
          <Reveal>
            <h2 className="project-detail__section-title">
              {PROJECT_DETAIL_CONTENT.galleryTitle}
            </h2>
          </Reveal>

          <div className="project-detail__gallery">
            {galleryImages.map((imageUrl, idx) => (
              <Reveal key={`${imageUrl}-${idx}`} delay={Math.min(idx * 0.06, 0.24)}>
                <button
                  type="button"
                  className="surface-card project-detail__gallery-item"
                  aria-label={`Open gallery image ${idx + 1} for ${project.title}`}
                  onClick={() => setLightboxIndex(galleryStartIndex + idx)}
                >
                  <img
                    src={imageUrl}
                    alt={`${project.title} — Frame ${String(idx + 1).padStart(2, '0')}`}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="project-detail__gallery-img"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Navigation */}
      {(project.prev || project.next) && (
        <section className="container section project-detail__nav-section">
          <Reveal>
            <ProjectNav prev={project.prev} next={project.next} />
          </Reveal>
        </section>
      )}

      {/* Start a project CTA */}
      <section className="container section">
        <Reveal>
          <div className="surface-card project-detail__cta">
            <div className="project-detail__cta-copy">
              <h2 className="project-detail__cta-title">{PROJECT_DETAIL_CONTENT.ctaTitle}</h2>
              <p className="text-muted">{PROJECT_DETAIL_CONTENT.ctaText}</p>
            </div>
            <Link to="/contact" className="btn btn-silver">
              <span>{PROJECT_DETAIL_CONTENT.ctaButton}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>

      <Lightbox
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </article>
  );
}
