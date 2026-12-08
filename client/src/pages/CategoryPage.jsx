import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { useFetch } from '../hooks/useFetch.js';
import { CATEGORY_PAGE_CONTENT } from '../data/siteContent.js';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { ServiceIcon } from '../components/common/ServiceIcon.jsx';
import { Reveal } from '../components/common/Reveal.jsx';
import { ProjectGrid } from '../components/work/ProjectGrid.jsx';
import { NotFoundPage } from './NotFoundPage.jsx';
import './CategoryPage.css';

export function CategoryPage() {
  const { category } = useParams();

  const {
    data: categories,
    loading: catsLoading,
    error: catsError,
  } = useFetch('/categories');

  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
    refetch: refetchProjects,
  } = useFetch(category ? `/projects?category=${encodeURIComponent(category)}` : null);

  const matchedCategory = useMemo(() => {
    if (!Array.isArray(categories)) return null;
    return categories.find((item) => item.slug === category) || null;
  }, [categories, category]);

  const otherCategories = useMemo(() => {
    if (!Array.isArray(categories)) return [];
    return categories.filter((item) => item.slug !== category);
  }, [categories, category]);

  if (!catsLoading && !catsError && Array.isArray(categories) && !matchedCategory) {
    return <NotFoundPage />;
  }

  const projectCount = Array.isArray(projects) ? projects.length : 0;
  const countLabel = projectsLoading
    ? 'Loading...'
    : `${String(projectCount).padStart(2, '0')} ${projectCount === 1 ? 'Project' : 'Projects'}`;

  return (
    <div className="category-page">
      <section className="container category-hero">
        <Reveal>
          <Link to="/work" className="category-hero__back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{CATEGORY_PAGE_CONTENT.backLabel}</span>
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="category-hero__card surface-card">
            <div className="category-hero__top">
              <span className="category-hero__icon">
                <ServiceIcon name={matchedCategory?.icon} size={24} />
              </span>
              <span className="category-hero__count">{countLabel}</span>
            </div>

            <SectionHeading
              eyebrow="Creative Domain"
              title={matchedCategory?.name || category}
              subtitle={matchedCategory?.description}
            />
          </div>
        </Reveal>
      </section>

      <section className="container section">
        <ProjectGrid
          projects={projects}
          loading={projectsLoading || catsLoading}
          error={projectsError || catsError}
          onRetry={refetchProjects}
          skeletonCount={3}
          emptyMessage={CATEGORY_PAGE_CONTENT.emptyMessage}
        />
      </section>

      {otherCategories.length > 0 && (
        <section className="container section category-others">
          <Reveal>
            <SectionHeading
              eyebrow={CATEGORY_PAGE_CONTENT.otherDomainsEyebrow}
              title={CATEGORY_PAGE_CONTENT.otherDomainsTitle}
              italicWord={CATEGORY_PAGE_CONTENT.otherDomainsItalicWord}
              as="h2"
            />
          </Reveal>

          <div className="category-others__grid">
            {otherCategories.map((cat, idx) => (
              <Reveal key={cat._id || cat.slug} delay={Math.min(idx * 0.04, 0.24)}>
                <Link to={`/work/${cat.slug}`} className="surface-card category-other-tile">
                  <div className="category-other-tile__top">
                    <span className="category-other-tile__icon">
                      <ServiceIcon name={cat.icon} size={18} />
                    </span>
                    <ArrowUpRight
                      size={15}
                      className="category-other-tile__arrow"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="category-other-tile__name">{cat.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
