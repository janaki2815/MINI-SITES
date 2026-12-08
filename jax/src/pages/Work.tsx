import React, { useState } from 'react';
import { CINE_TOGETHER, MAIN_PROJECTS, MINI_PROJECTS, DIAGRAM_CAPTION } from '../data/projects';
import type { Project, DiagramKind } from '../data/projects';
import { SiteHeader, SiteFooter } from '../components/site/SiteShell';
import { ArrowUpRight, ArrowRight } from '../components/site/icons';
import { DiagramIllustration } from './diagrams';

/* ------------------------------------------------------------------
   Work / Projects page
   Cream canvas, red header, character peeking over it, featured Cine
   Together, then the four main projects, then Mini Projects.
   ------------------------------------------------------------------ */

export function WorkPage({ initialProject }: { initialProject?: Project }) {
  const [selected, setSelected] = useState<Project | null>(initialProject ?? null);

  return (
    <div className="work">
      <a href="#main" className="page__skip">
        Skip to content
      </a>

      <SiteHeader expression="relaxed" />

      <main id="main" className="work__main" tabIndex={-1}>
        <header className="work__masthead">
          <div className="work__kickerrow">
            <span className="kicker">Selected work</span>
            <span className="work__count">8 projects</span>
          </div>

          <h1 className="work__title">
            Work
            <svg
              className="work__underline"
              viewBox="0 0 320 18"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M4 13 C 70 4, 150 17, 316 6"
                fill="none"
                stroke="#e11d24"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </svg>
          </h1>

          <p className="work__lede">
            Real things I built and shipped, plus small experiments. Each one links to its
            repository — and to a live app where one exists.
          </p>

          <div className="work__corner-char" aria-hidden="true">
            <WorkCharacter />
          </div>
        </header>

        {/* ── Featured ── */}
        <section className="work__featured" aria-labelledby="featured-title">
          <div className="work__featured-card">
            <div className="work__featured-copy">
              <div className="work__badge-row">
                <span className="badge badge--red">Featured project</span>
                <span className="work__index">{CINE_TOGETHER.index}</span>
              </div>

              <h2 id="featured-title" className="work__featured-title">
                Cine Together
              </h2>

              <p className="work__featured-sub">{CINE_TOGETHER.subtitle}</p>

              <p className="work__featured-desc">{CINE_TOGETHER.description}</p>

              <div className="work__tech-row">
                {CINE_TOGETHER.tech.map((t) => (
                  <span key={t} className="work__tech">
                    {t}
                  </span>
                ))}
              </div>

              <div className="work__actions">
                <a
                  className="btn btn--red"
                  href={CINE_TOGETHER.live}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Open Cine Together <ArrowUpRight size={16} />
                </a>
                <a
                  className="btn btn--ghost"
                  href={CINE_TOGETHER.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  GitHub
                </a>
              </div>

              <button
                type="button"
                className="work__detail-link"
                onClick={() => setSelected(CINE_TOGETHER)}
              >
                Read the case study <ArrowRight size={15} />
              </button>
            </div>

            <div className="work__featured-visual">
              <DiagramIllustration kind="cine" />
              <p className="work__diagram-caption">{DIAGRAM_CAPTION.cine}</p>
            </div>
          </div>
        </section>

        {/* ── Four main projects ── */}
        <section className="work__section" aria-labelledby="main-projects-title">
          <div className="work__section-head">
            <h2 id="main-projects-title" className="work__section-title">
              Main projects
            </h2>
            <p className="work__section-note">
              All four are complete. Three have live demos; Pneumonia Detection is educational only.
            </p>
          </div>

          <div className="work__grid">
            {MAIN_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => setSelected(project)}
              />
            ))}
          </div>
        </section>

        {/* ── Mini projects ── */}
        <section className="work__section" aria-labelledby="mini-projects-title">
          <div className="work__section-head">
            <h2 id="mini-projects-title" className="work__section-title">
              Mini projects / experiments
            </h2>
            <p className="work__section-note">
              Small, useful things. They live in the same repository as this portfolio.
            </p>
          </div>

          <div className="work__mini-grid">
            {MINI_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                compact
                onOpen={() => setSelected(project)}
              />
            ))}
          </div>
        </section>

        <div className="work__more">
          <a
            className="btn btn--ink"
            href="https://github.com/janaki2815/MINI-SITES"
            target="_blank"
            rel="noreferrer noopener"
          >
            See everything on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </main>

      <SiteFooter />

      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------
   Project card
   ------------------------------------------------------------------ */

function ProjectCard({
  project,
  compact = false,
  onOpen,
}: {
  project: Project;
  compact?: boolean;
  onOpen: () => void;
}) {
  return (
    <article className={`project-card${compact ? ' project-card--mini' : ''}`}>
      <div className="project-card__visual">
        <DiagramIllustration kind={project.diagram} />
        <span className="project-card__index">{project.index}</span>
      </div>

      <div className="project-card__body">
        <div className="project-card__head">
          <h3 className="project-card__title">{project.title}</h3>
          <span className="project-card__sub">{project.subtitle}</span>
        </div>

        <p className="project-card__desc">{project.summary}</p>

        <div className="project-card__tech">
          {project.tech.slice(0, compact ? 3 : 5).map((t) => (
            <span key={t} className="work__tech work__tech--small">
              {t}
            </span>
          ))}
        </div>

        <div className="project-card__links">
          <a
            className="text-link"
            href={project.repo}
            target="_blank"
            rel="noreferrer noopener"
          >
            Code <ArrowUpRight size={14} />
          </a>
          {project.live ? (
            <a className="text-link text-link--live" href={project.live} target="_blank" rel="noreferrer noopener">
              Live <ArrowUpRight size={14} />
            </a>
          ) : (
            <span className="text-link text-link--muted">No live demo</span>
          )}
          <button type="button" className="text-link text-link--button" onClick={onOpen}>
            Details
          </button>
        </div>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------
   Work character (a slightly larger, more expressive variant)
   ------------------------------------------------------------------ */

function WorkCharacter() {
  return (
    <div className="work__char">
      <span className="work__char-hands" aria-hidden="true">
        <i />
        <i />
      </span>
      <svg viewBox="0 0 200 200" className="work__char-svg" aria-hidden="true">
        <g>
          <path
            d="M40 96c0-40 30-66 66-66s66 26 66 66c0 30-18 48-44 52l-8 10h-24l-8-10C58 144 40 126 40 96Z"
            fill="#fdfbf7"
            stroke="#0c0d10"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path d="M34 92c-16 0-24 14-18 28 6 14 24 16 30 4" fill="#fdfbf7" stroke="#0c0d10" strokeWidth="6" strokeLinejoin="round" />
          <path d="M166 92c16 0 24 14 18 28-6 14-24 16-30 4" fill="#fdfbf7" stroke="#0c0d10" strokeWidth="6" strokeLinejoin="round" />
          {/* eyes */}
          <ellipse cx="76" cy="92" rx="19" ry="22" fill="#fff" stroke="#0c0d10" strokeWidth="5" />
          <ellipse cx="124" cy="92" rx="19" ry="22" fill="#fff" stroke="#0c0d10" strokeWidth="5" />
          <circle cx="76" cy="92" r="9.5" fill="#0c0d10" />
          <circle cx="124" cy="92" r="9.5" fill="#0c0d10" />
          <circle cx="72.5" cy="87.5" r="3.4" fill="#fff" />
          <circle cx="120.5" cy="87.5" r="3.4" fill="#fff" />
          {/* brows */}
          <path d="M62 66c8-4 18-4 24 2" stroke="#0c0d10" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M124 66c6-4 16-4 22 2" stroke="#0c0d10" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* mouth */}
          <path d="M82 124c7 12 29 12 36 0" stroke="#0c0d10" strokeWidth="5" strokeLinecap="round" fill="none" />
          {/* blush */}
          <ellipse cx="58" cy="124" rx="12" ry="8" fill="#e11d24" opacity="0.18" />
          <ellipse cx="142" cy="124" rx="12" ry="8" fill="#e11d24" opacity="0.18" />
        </g>
      </svg>
      <div className="work__char-edge" aria-hidden="true" />
      <i className="work__char-hand work__char-hand--l" />
      <i className="work__char-hand work__char-hand--r" />
    </div>
  );
}

/* ------------------------------------------------------------------
   Project detail modal — a lightweight, accessible dialog
   ------------------------------------------------------------------ */

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal">
        <button type="button" className="modal__close" onClick={onClose} aria-label="Close details">
          ✕
        </button>

        <p className="modal__eyebrow">
          Project {project.index} · {project.subtitle}
        </p>
        <h2 className="modal__title">{project.title}</h2>
        <p className="modal__desc">{project.description}</p>

        <div className="modal__section">
          <h3>What it does</h3>
          <p>{project.summary}</p>
        </div>

        <div className="modal__section">
          <h3>Built with</h3>
          <div className="work__tech-row">
            {project.tech.map((t) => (
              <span key={t} className="work__tech">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="modal__section modal__section--diagram">
          <h3>How it fits together</h3>
          <DiagramIllustration kind={project.diagram} />
          <p className="work__diagram-caption">{DIAGRAM_CAPTION[project.diagram]}</p>
        </div>

        {project.note && <p className="modal__note">{project.note}</p>}

        <div className="modal__actions">
          <a className="btn btn--red" href={project.repo} target="_blank" rel="noreferrer noopener">
            View repository <ArrowUpRight size={16} />
          </a>
          {project.live && (
            <a className="btn btn--ghost" href={project.live} target="_blank" rel="noreferrer noopener">
              {project.liveLabel ?? 'Live app'}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
