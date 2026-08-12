import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

type Tab = 'projects' | 'articles';

export default function Publications() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('projects');
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const { projects, articles, intro } = profile.publications;

  return (
    <section id="publications" className="section section--alt" ref={ref}>
      <div className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section__header">
          <span className="section__number">04</span>
          <h2 className="section__title">Publications & Research</h2>
        </div>

        <p className="publications__intro">{intro}</p>

        <div className="publications__tabs">
          <div className="publications__tab-track">
            <button
              type="button"
              className={`publications__tab ${activeTab === 'projects' ? 'publications__tab--active' : ''}`}
              onClick={() => setActiveTab('projects')}
            >
              <span className="publications__tab-icon">◈</span>
              Projects
            </button>
            <button
              type="button"
              className={`publications__tab ${activeTab === 'articles' ? 'publications__tab--active' : ''}`}
              onClick={() => setActiveTab('articles')}
            >
              <span className="publications__tab-icon">✦</span>
              Articles
            </button>
            <span
              className="publications__tab-indicator"
              style={{ transform: activeTab === 'projects' ? 'translateX(0)' : 'translateX(100%)' }}
            />
          </div>
        </div>

        <div className="publications__panels">
          <div
            className={`publications__panel ${activeTab === 'projects' ? 'publications__panel--active' : ''}`}
            aria-hidden={activeTab !== 'projects'}
          >
            <div className="projects__grid">
              {projects.map((project, i) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`project-card ${hovered === i ? 'project-card--hovered' : ''}`}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="project-card__glow" />
                  <h3 className="project-card__name">{project.name}</h3>
                  <p className="project-card__desc">{project.description}</p>
                  <div className="project-card__tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  <span className="project-card__link">Visit →</span>
                </a>
              ))}

              <div className="publication-placeholder">
                <div className="publication-placeholder__shimmer" />
                <span className="publication-placeholder__icon">◈</span>
                <h3>More Projects Coming Soon</h3>
                <p>
                  Additional research and development projects will be published here
                  as they are finalized and approved for release.
                </p>
              </div>
            </div>
          </div>

          <div
            className={`publications__panel ${activeTab === 'articles' ? 'publications__panel--active' : ''}`}
            aria-hidden={activeTab !== 'articles'}
          >
            {articles.length > 0 ? (
              <div className="articles__grid">
                {articles.map((article) => (
                  <article key={article.title} className="article-card">
                    <h3>{article.title}</h3>
                    <p>{article.description}</p>
                    {article.url && (
                      <a href={article.url} target="_blank" rel="noopener noreferrer">
                        Read →
                      </a>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="publication-empty">
                <div className="publication-empty__orbit">
                  <span className="publication-empty__star publication-empty__star--1">✦</span>
                  <span className="publication-empty__star publication-empty__star--2">◈</span>
                  <span className="publication-empty__star publication-empty__star--3">✧</span>
                </div>
                <h3>Articles & Papers</h3>
                <p>
                  Academic articles, research papers, and technical publications will appear here.
                  New work is added as it becomes ready for public release.
                </p>
                <span className="publication-empty__badge">Publishing Soon</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
