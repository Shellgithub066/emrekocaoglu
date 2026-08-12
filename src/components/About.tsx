import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/profile';

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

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

  return (
    <section id="about" className="section" ref={ref}>
      <div className={`container reveal ${visible ? 'reveal--visible' : ''}`}>
        <div className="section__header">
          <span className="section__number">01</span>
          <h2 className="section__title">About Me</h2>
        </div>

        <div className="about__grid">
          <div className="about__text">
            {profile.about.map((paragraph, i) => (
              <p key={i} className="about__paragraph">{paragraph}</p>
            ))}

            <div className="about__education">
              <h3>Education</h3>
              <p>
                <strong>{profile.education.institution}</strong> — {profile.education.department}
              </p>
              <p className="about__gpa">GPA: {profile.education.gpa}</p>
              <p className="about__note">{profile.education.note}</p>
            </div>
          </div>

          <div className="about__interests">
            <h3>Areas of Interest</h3>
            <div className="interest-grid">
              {profile.interests.map((item) => (
                <div
                  key={item.label}
                  className="interest-card"
                  style={{ '--accent': item.color } as React.CSSProperties}
                >
                  <span className="interest-card__icon">{item.icon}</span>
                  <span className="interest-card__label">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="about__affiliations">
              <h3>Affiliations</h3>
              <ul>
                {profile.affiliations.map((a) => (
                  <li key={a.org}>
                    <strong>{a.org}</strong>
                    <span>{a.location} · {a.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
