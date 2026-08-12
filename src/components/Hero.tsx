import { useEffect, useState } from 'react';
import { profile } from '../data/profile';

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className={`hero__content container ${visible ? 'hero__content--visible' : ''}`}>
        <p className="hero__badge">
          <span className="hero__badge-dot" />
          Available for collaborations
        </p>

        <h1 className="hero__title">
          {profile.name.split(' ')[0]}
          <br />
          <span className="hero__title-accent">{profile.name.split(' ').slice(1).join(' ')}</span>
        </h1>

        <p className="hero__subtitle">{profile.title}</p>
        <p className="hero__tagline">{profile.tagline}</p>

        <div className="hero__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => document.getElementById('publications')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View Publications
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get In Touch
          </button>
        </div>

        <div className="hero__stats">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="hero__stat">
              <span className="hero__stat-value">{stat.value}</span>
              <span className="hero__stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
