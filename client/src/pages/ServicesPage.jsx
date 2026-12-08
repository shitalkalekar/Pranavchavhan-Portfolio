import { Link } from 'react-router-dom';
import { AlertCircle, ArrowUpRight, RefreshCw } from 'lucide-react';
import { useFetch } from '../hooks/useFetch.js';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { ServiceIcon } from '../components/common/ServiceIcon.jsx';
import { Loader } from '../components/common/Loader.jsx';
import './ServicesPage.css';

export function ServicesPage() {
  const { data: categories, loading, error, refetch } = useFetch('/categories');

  return (
    <section className="container section">
      <SectionHeading
        eyebrow="Services"
        title="Creative Services"
        italicWord="Services"
        subtitle="Creative Mind. Visual Stories. Powerful Designs."
      />

      <div className="services-content">
        {loading && <Loader variant="cards" count={8} label="Loading services..." />}

        {!loading && error && (
          <div className="surface-card services-error" role="alert">
            <AlertCircle size={24} className="services-error__icon" aria-hidden="true" />
            <div>
              <h2 className="services-error__title">Unable to load services</h2>
              <p className="text-muted">{error}</p>
            </div>
            <button type="button" className="btn btn-ghost" onClick={refetch}>
              <RefreshCw size={15} aria-hidden="true" />
              <span>Try Again</span>
            </button>
          </div>
        )}

        {!loading && !error && Array.isArray(categories) && (
          <div className="services-grid">
            {categories.map((category, index) => (
              <Link
                key={category._id || category.slug}
                to={`/work/${category.slug}`}
                className="surface-card service-card"
              >
                <div className="service-card__top">
                  <span className="service-card__number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="service-card__icon">
                    <ServiceIcon name={category.icon} size={20} />
                  </span>
                </div>

                <div className="service-card__body">
                  <h2 className="service-card__title">{category.name}</h2>
                  <p className="service-card__description text-muted">
                    {category.description}
                  </p>
                </div>

                <div className="service-card__footer">
                  <span>Explore Work</span>
                  <ArrowUpRight size={16} className="service-card__arrow" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
