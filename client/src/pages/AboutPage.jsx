import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap } from 'lucide-react';
import { ABOUT_CONTENT, CREATIVE_VISION } from '../data/siteContent.js';
import { SectionHeading } from '../components/common/SectionHeading.jsx';
import { ServiceIcon } from '../components/common/ServiceIcon.jsx';
import { Reveal } from '../components/common/Reveal.jsx';
import './AboutPage.css';

export function AboutPage() {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <div className="about-page">
      {/* 1. HERO */}
      <section className="container section about-hero">
        <div className="about-hero__grid">
          <div className="about-hero__content">
            <Reveal>
              <SectionHeading
                eyebrow={ABOUT_CONTENT.eyebrow}
                title={ABOUT_CONTENT.title}
                italicWord={ABOUT_CONTENT.italicWord}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="about-hero__bio text-muted">{ABOUT_CONTENT.bio}</p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="about-hero__visual">
            <div className="about-portrait surface-card">
              {!portraitFailed ? (
                <img
                  src={ABOUT_CONTENT.portrait.src}
                  alt={ABOUT_CONTENT.portrait.alt}
                  width={480}
                  height={600}
                  loading="lazy"
                  className="about-portrait__img"
                  onError={() => setPortraitFailed(true)}
                />
              ) : (
                <div className="about-portrait__fallback" aria-label={ABOUT_CONTENT.portrait.alt}>
                  <span>PSC</span>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. PROFESSIONAL SKILLS (12 TILES) */}
      <section className="container section">
        <Reveal>
          <SectionHeading
            eyebrow={ABOUT_CONTENT.skillsEyebrow}
            title={ABOUT_CONTENT.skillsTitle}
            italicWord={ABOUT_CONTENT.skillsItalicWord}
            as="h2"
          />
        </Reveal>

        <div className="about-skills__grid">
          {ABOUT_CONTENT.skills.map((skill, index) => (
            <Reveal key={skill.name} delay={Math.min(index * 0.04, 0.3)}>
              <div className="surface-card about-skill-tile">
                <span className="about-skill-tile__icon">
                  <ServiceIcon name={skill.icon} size={18} />
                </span>
                <span className="about-skill-tile__name">{skill.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. EDUCATION TIMELINE */}
      <section className="container section">
        <Reveal>
          <SectionHeading
            eyebrow={ABOUT_CONTENT.educationEyebrow}
            title={ABOUT_CONTENT.educationTitle}
            italicWord={ABOUT_CONTENT.educationItalicWord}
            as="h2"
          />
        </Reveal>

        <ol className="education-timeline">
          {ABOUT_CONTENT.education.map((item, index) => (
            <li key={item.level} className="education-timeline__item">
              <Reveal delay={index * 0.08}>
                <div className="education-timeline__node" aria-hidden="true">
                  <GraduationCap size={14} />
                </div>
                <div className="surface-card education-timeline__card">
                  <div className="education-timeline__header">
                    <h3 className="education-timeline__level">{item.level}</h3>
                    <span className="education-timeline__year">{item.year}</span>
                  </div>
                  <p className="education-timeline__institution text-muted">{item.institution}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. CREATIVE VISION */}
      <section className="container section">
        <Reveal>
          <div className="about-vision surface-card">
            <span className="eyebrow">{CREATIVE_VISION.eyebrow}</span>
            <blockquote className="about-vision__quote">
              &ldquo;{CREATIVE_VISION.quote}&rdquo;
            </blockquote>
          </div>
        </Reveal>
      </section>

      {/* 5. CTA */}
      <section className="container section about-cta-section">
        <Reveal>
          <div className="about-cta surface-card">
            <SectionHeading
              eyebrow={ABOUT_CONTENT.cta.eyebrow}
              title={ABOUT_CONTENT.cta.title}
              italicWord={ABOUT_CONTENT.cta.italicWord}
              as="h2"
              align="center"
            />
            <Link to={ABOUT_CONTENT.cta.buttonTo} className="btn btn-silver">
              <span>{ABOUT_CONTENT.cta.buttonLabel}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
