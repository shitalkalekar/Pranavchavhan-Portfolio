import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { useFetch } from '../hooks/useFetch.js';
import {
  CATEGORIES_STRIP_CONTENT,
  CREATIVE_VISION,
  CTA_CONTENT,
  HERO_CONTENT,
  MARQUEE_SERVICES,
  SELECTED_WORK_CONTENT,
  STATS,
} from '../data/siteContent.js';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { ServiceIcon } from '../components/common/ServiceIcon.jsx';
import { StatItem } from '../components/common/StatItem.jsx';
import { Reveal } from '../components/common/Reveal.jsx';
import { ProjectGrid } from '../components/work/ProjectGrid.jsx';
import './HomePage.css';

function renderItalicWord(text, italicWord) {
  if (!italicWord) return text;
  const idx = text.toLowerCase().indexOf(italicWord.toLowerCase());
  if (idx === -1) return text;

  return (
    <>
      {text.slice(0, idx)}
      <span className="headline-italic">{text.slice(idx, idx + italicWord.length)}</span>
      {text.slice(idx + italicWord.length)}
    </>
  );
}

export function HomePage() {
  const prefersReducedMotion = useReducedMotion();
  const [portraitFailed, setPortraitFailed] = useState(false);

  const {
    data: featuredProjects,
    loading: projectsLoading,
    error: projectsError,
    refetch: refetchProjects,
  } = useFetch('/projects?featured=true');

  const {
    data: categories,
    loading: categoriesLoading,
    error: categoriesError,
  } = useFetch('/categories');

  const marqueeItems =
    Array.isArray(categories) && categories.length > 0
      ? categories.map((cat) => cat.name)
      : MARQUEE_SERVICES;

  return (
    <div className="home-page">
      {/* 1. HERO */}
      <section className="hero">
        <div className="hero__backdrop" aria-hidden="true">
          <div className="hero__grid-bg" />
          <motion.div
            className="hero__glow"
            animate={
              prefersReducedMotion
                ? undefined
                : { opacity: [0.55, 0.85, 0.55], scale: [1, 1.06, 1] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="container hero__container">
          <div className="hero__content">
            <Reveal delay={0}>
              <span className="eyebrow">{HERO_CONTENT.label}</span>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="hero__headline">
                {renderItalicWord(HERO_CONTENT.title, HERO_CONTENT.italicWord)}
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="hero__intro text-muted">{HERO_CONTENT.intro}</p>
            </Reveal>

            <Reveal delay={0.16}>
              <ul className="hero__skills" aria-label="Core skills">
                {HERO_CONTENT.skills.map((skill) => (
                  <li key={skill} className="hero__chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="hero__actions">
                <Link to={HERO_CONTENT.primaryCta.to} className="btn btn-silver">
                  <span>{HERO_CONTENT.primaryCta.label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link to={HERO_CONTENT.secondaryCta.to} className="btn btn-ghost">
                  <span>{HERO_CONTENT.secondaryCta.label}</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="hero__visual">
            <div className="hero__portrait-frame">
              {!portraitFailed ? (
                <img
                  src={HERO_CONTENT.portrait.src}
                  alt={HERO_CONTENT.portrait.alt}
                  className="hero__portrait-img"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <div className="hero__portrait-fallback" aria-label={HERO_CONTENT.portrait.alt}>
                  <span>PSC</span>
                </div>
              )}
              <div className="hero__portrait-vignette" aria-hidden="true" />
              <div className="hero__portrait-tag">
                <span className="hero__portrait-dot" aria-hidden="true" />
                <span>{HERO_CONTENT.portrait.tag}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. STATS ROW */}
      <section className="container section stats-section" aria-label="Experience statistics">
        <div className="stats-grid">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.08}>
              <StatItem
                value={stat.value}
                suffix={stat.suffix}
                padTo={stat.padTo}
                label={stat.label}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. SERVICES MARQUEE */}
      <section className="marquee-section" aria-label="Services overview">
        <div className="marquee">
          <div className="marquee__track">
            {[0, 1].map((loopIndex) => (
              <div
                key={loopIndex}
                className="marquee__group"
                aria-hidden={loopIndex === 1 ? 'true' : undefined}
              >
                {marqueeItems.map((item) => (
                  <span key={`${loopIndex}-${item}`} className="marquee__item">
                    <span>{item}</span>
                    <Sparkles size={14} className="marquee__star" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK */}
      <section className="container section">
        <Reveal>
          <div className="selected-work__header">
            <SectionHeading
              eyebrow={SELECTED_WORK_CONTENT.eyebrow}
              title={SELECTED_WORK_CONTENT.title}
              italicWord={SELECTED_WORK_CONTENT.italicWord}
              as="h2"
            />
            <Link to={SELECTED_WORK_CONTENT.exploreTo} className="selected-work__explore">
              <span>{SELECTED_WORK_CONTENT.exploreLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="selected-work__grid">
          <ProjectGrid
            projects={featuredProjects}
            loading={projectsLoading}
            error={projectsError}
            onRetry={refetchProjects}
            skeletonCount={6}
          />
        </div>
      </section>

      {/* 5. WORK CATEGORIES STRIP */}
      <section className="container section">
        <Reveal>
          <SectionHeading
            eyebrow={CATEGORIES_STRIP_CONTENT.eyebrow}
            title={CATEGORIES_STRIP_CONTENT.title}
            italicWord={CATEGORIES_STRIP_CONTENT.italicWord}
            as="h2"
          />
        </Reveal>

        <div className="categories-strip">
          {categoriesLoading && (
            <div className="categories-strip__grid" role="status" aria-label="Loading categories">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="category-tile category-tile--skeleton">
                  <span className="skeleton-line skeleton-line--xs" />
                  <span className="skeleton-line skeleton-line--md" />
                </div>
              ))}
            </div>
          )}

          {!categoriesLoading && categoriesError && (
            <p className="text-muted" role="alert">
              {categoriesError}
            </p>
          )}

          {!categoriesLoading && !categoriesError && Array.isArray(categories) && (
            <div className="categories-strip__grid">
              {categories.map((cat, idx) => (
                <Reveal key={cat._id || cat.slug} delay={Math.min(idx * 0.04, 0.24)}>
                  <Link to={`/work/${cat.slug}`} className="surface-card category-tile">
                    <div className="category-tile__top">
                      <span className="category-tile__icon">
                        <ServiceIcon name={cat.icon} size={18} />
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="category-tile__arrow"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="category-tile__name">{cat.name}</span>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. CREATIVE VISION */}
      <section className="container section">
        <Reveal>
          <div className="vision-block surface-card">
            <span className="eyebrow">{CREATIVE_VISION.eyebrow}</span>
            <blockquote className="vision-block__quote">
              &ldquo;{CREATIVE_VISION.quote}&rdquo;
            </blockquote>
          </div>
        </Reveal>
      </section>

      {/* 7. CTA SECTION */}
      <section className="container section cta-section">
        <Reveal>
          <div className="cta-card surface-card">
            <SectionHeading
              eyebrow={CTA_CONTENT.eyebrow}
              title={CTA_CONTENT.title}
              italicWord={CTA_CONTENT.italicWord}
              subtitle={CTA_CONTENT.text}
              as="h2"
              align="center"
            />
            <Link to={CTA_CONTENT.buttonTo} className="btn btn-silver">
              <span>{CTA_CONTENT.buttonLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
