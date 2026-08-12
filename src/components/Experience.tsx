import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="section" ref={ref}>
      <div className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section__header">
          <span className="section__number">03</span>
          <h2 className="section__title">Work Experience</h2>
        </div>

        <div className="timeline">
          {profile.experience.map((job, i) => (
            <div
              key={job.company}
              className={`timeline__item ${expanded === i ? 'timeline__item--expanded' : ''}`}
            >
              <div className="timeline__marker">
                <span className="timeline__dot" />
                {i < profile.experience.length - 1 && <span className="timeline__line" />}
              </div>

              <div className="timeline__card">
                <button
                  type="button"
                  className="timeline__header"
                  onClick={() => setExpanded(expanded === i ? null : i)}
                >
                  <div>
                    <h3 className="timeline__company">
                      {job.url ? (
                        <a href={job.url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                          {job.company}
                        </a>
                      ) : (
                        job.company
                      )}
                    </h3>
                    <p className="timeline__role">{job.role}</p>
                  </div>
                  <div className="timeline__meta">
                    <span className="timeline__period">{job.period}</span>
                    {'location' in job && job.location && (
                      <span className="timeline__location">{job.location}</span>
                    )}
                  </div>
                </button>

                <div className="timeline__body">
                  <ul>
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <div className="timeline__tags">
                    {job.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
