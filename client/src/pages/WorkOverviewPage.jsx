import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch.js';
import { WORK_OVERVIEW_CONTENT } from '../data/siteContent.js';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { Reveal } from '../components/common/Reveal.jsx';
import { CategoryTabs } from '../components/work/CategoryTabs.jsx';
import { ProjectGrid } from '../components/work/ProjectGrid.jsx';
import './WorkOverviewPage.css';

export function WorkOverviewPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || '';

  const { data: categories } = useFetch('/categories');
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
    refetch: refetchProjects,
  } = useFetch('/projects');

  const handleSelectCategory = (slug) => {
    if (!slug) {
      setSearchParams({});
    } else {
      setSearchParams({ category: slug });
    }
  };

  const filteredProjects = useMemo(() => {
    if (!Array.isArray(projects)) return [];
    if (!activeCategory) return projects;
    return projects.filter((project) => project.category?.slug === activeCategory);
  }, [projects, activeCategory]);

  return (
    <div className="work-overview-page">
      <section className="container work-overview__header">
        <Reveal>
          <SectionHeading
            eyebrow={WORK_OVERVIEW_CONTENT.eyebrow}
            title={WORK_OVERVIEW_CONTENT.title}
            italicWord={WORK_OVERVIEW_CONTENT.italicWord}
            subtitle={WORK_OVERVIEW_CONTENT.subtitle}
          />
        </Reveal>
      </section>

      <CategoryTabs
        categories={Array.isArray(categories) ? categories : []}
        activeCategory={activeCategory}
        onSelect={handleSelectCategory}
      />

      <section className="container section">
        <ProjectGrid
          projects={filteredProjects}
          loading={projectsLoading}
          error={projectsError}
          onRetry={refetchProjects}
          skeletonCount={6}
          emptyMessage={WORK_OVERVIEW_CONTENT.emptyMessage}
          animateFilterKey={activeCategory || 'all'}
        />
      </section>
    </div>
  );
}
